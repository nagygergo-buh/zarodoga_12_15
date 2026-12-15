import { useEffect, useMemo, useRef, useState } from 'react';
import { apiRequest } from './utils/api.js';
import { formatNumber } from './utils/country.js';
import AppHeader from './components/AppHeader.jsx';
import { IntroSection, RulesPanel } from './components/GameIntro.jsx';
import GuessForm from './components/GuessForm.jsx';
import ColorGuide from './components/ColorGuide.jsx';
import HintPanel from './components/HintPanel.jsx';
import GuessBoard from './components/GuessBoard.jsx';
import { AppFooter, BottomNote } from './components/GameFooter.jsx';

const MAX_ATTEMPTS_FALLBACK = 12;

function App() {
  const [gameInfo, setGameInfo] = useState(null);
  const [countries, setCountries] = useState([]);
  const [guesses, setGuesses] = useState([]);
  const [input, setInput] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [startingGame, setStartingGame] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [answer, setAnswer] = useState('');
  const [gameStatus, setGameStatus] = useState('playing');
  const [usedHintLevels, setUsedHintLevels] = useState([]);
  const [hints, setHints] = useState([]);
  const [hintLoading, setHintLoading] = useState('');
  const [showRules, setShowRules] = useState(false);
  const inputRef = useRef(null);

  // Az oldal betöltésekor új véletlenszerű kört indítunk és lekérjük az országlistát.
  useEffect(() => {
    let active = true;

    Promise.all([
      apiRequest('/game/new', { method: 'POST' }),
      apiRequest('/countries'),
      apiRequest('/health')
    ])
      .then(([info, countryList]) => {
        if (!active) return;
        setGameInfo(info);
        setCountries(countryList);
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => active && setLoading(false));

    return () => { active = false; };
  }, []);

  const maxAttempts = gameInfo?.maxAttempts || MAX_ATTEMPTS_FALLBACK;
  const remaining = Math.max(0, maxAttempts - guesses.length);
  const guessedCountryIds = useMemo(
    () => new Set(guesses.map((item) => Number(item.guess.id))),
    [guesses]
  );
  const filteredCountries = useMemo(() => {
    const query = input.trim().toLocaleLowerCase('hu-HU');
    return countries.filter((country) => {
      if (guessedCountryIds.has(Number(country.id))) return false;
      return !query || country.name.toLocaleLowerCase('hu-HU').includes(query);
    });
  }, [countries, input, guessedCountryIds]);

  const ended = gameStatus !== 'playing';
  // Segítség egy-egy alkalommal a 3., 6. és 9. tipp után.
  const hintLevel = Math.min(3, Math.floor(guesses.length / 3));
  const canOfferHint = !ended && hintLevel > 0;
  const hintAlreadyUsed = usedHintLevels.includes(hintLevel);

  function chooseCountry(country) {
    setSelectedCountry(country);
    setInput(country.name);
    setSuggestionsOpen(false);
    setError('');
  }

  function handleInputChange(value) {
    setInput(value);
    setSelectedCountry(null);
    setSuggestionsOpen(true);
    setError('');
  }

  function closeSuggestionsSoon() {
    window.setTimeout(() => setSuggestionsOpen(false), 140);
  }

  async function startNewGame() {
    if (startingGame || submitting || hintLoading) return;

    setStartingGame(true);
    setError('');
    try {
      const newGame = await apiRequest('/game/new', { method: 'POST' });
      setGameInfo(newGame);
      setGuesses([]);
      setInput('');
      setSelectedCountry(null);
      setSuggestionsOpen(false);
      setAnswer('');
      setGameStatus('playing');
      setUsedHintLevels([]);
      setHints([]);
      setHintLoading('');
      inputRef.current?.focus();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setStartingGame(false);
    }
  }

  async function submitGuess(event) {
    event?.preventDefault();
    if (submitting || hintLoading || ended) return;

    const country = selectedCountry || countries.find(
      (item) => item.name.toLocaleLowerCase('hu-HU') === input.trim().toLocaleLowerCase('hu-HU')
    );

    if (!country) {
      setError('Válassz ki egy országot a megjelenő listából!');
      inputRef.current?.focus();
      return;
    }

    if (guesses.some((item) => item.guess.id === country.id)) {
      setError('Ezt az országot már megpróbáltad. Válassz másikat!');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const result = await apiRequest('/game/guess', {
        method: 'POST',
        body: JSON.stringify({ gameId: gameInfo.gameId, countryId: country.id })
      });
      const nextGuesses = [result, ...guesses];
      setGuesses(nextGuesses);
      setInput('');
      setSelectedCountry(null);

      if (result.correct) {
        setGameStatus('won');
        setAnswer(result.answer || country.name);
      } else if (nextGuesses.length >= maxAttempts) {
        setGameStatus('lost');
        setAnswer(result.answer || '');
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function requestHint(type) {
    if (!gameInfo?.gameId || hintLoading || ended || !canOfferHint || hintAlreadyUsed) return;

    setHintLoading(type);
    setError('');
    try {
      const hint = await apiRequest('/game/hint', {
        method: 'POST',
        body: JSON.stringify({ gameId: gameInfo.gameId, type })
      });
      setHints((current) => [...current, hint]);
      setUsedHintLevels((current) => [...current, hint.level]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setHintLoading('');
    }
  }

  async function shareResult() {
    const score = gameStatus === 'won' ? `${guesses.length}/${maxAttempts}` : `X/${maxAttempts}`;
    const squares = guesses.slice().reverse().map((result) => {
      if (result.correct) return '🟩';
      const values = Object.values(result.feedback);
      const exact = values.filter((value) => value.status === 'correct').length;
      const partial = values.filter((value) => value.status === 'partial').length;
      return exact >= 3 ? '🟨' : partial > 0 ? '🟧' : '🟥';
    }).join('');
    const shareText = `OrszágTipp · Véletlen kör ${score}\n${squares}`;

    try {
      await navigator.clipboard.writeText(shareText);
      setError('Az eredményt a vágólapra másoltam.');
    } catch {
      setError(shareText);
    }
  }

  if (loading) {
    return <main className="loading-screen"><div className="loader" /><p>Játék betöltése…</p></main>;
  }

  if (error && countries.length === 0) {
    return (
      <main className="loading-screen error-screen">
        <div className="error-symbol">!</div>
        <h1>Nem sikerült elindítani a játékot</h1>
        <p>{error}</p>
        <p className="help-text">Ellenőrizd, hogy a MariaDB/MySQL és a backend szerver fut-e.</p>
        <button className="primary-button" onClick={() => window.location.reload()}>Újrapróbálom</button>
      </main>
    );
  }

  return (
    <div className="app-shell">
      <AppHeader
        onNewGame={startNewGame}
        startingGame={startingGame}
        submitting={submitting}
        hintLoading={hintLoading}
        showRules={showRules}
        onToggleRules={() => setShowRules((value) => !value)}
      />

      <main id="top" className="main-content">
        <IntroSection />
        {showRules && <RulesPanel onClose={() => setShowRules(false)} />}

        <section className="game-panel">
          <div className="panel-topline">
            <div>
              <div className="panel-label">AKTUÁLIS FELADVÁNY</div>
              <div className="date-label">Véletlenszerű ország</div>
            </div>
          </div>

          <GuessForm
            input={input}
            onInputChange={handleInputChange}
            onSubmit={submitGuess}
            inputRef={inputRef}
            suggestionsOpen={suggestionsOpen}
            onSuggestionsOpen={() => setSuggestionsOpen(true)}
            onSuggestionsClose={closeSuggestionsSoon}
            filteredCountries={filteredCountries}
            onChooseCountry={chooseCountry}
            ended={ended}
            submitting={submitting}
            hintLoading={hintLoading}
            remaining={remaining}
            maxAttempts={maxAttempts}
          />

          {error && (
            <div className={`inline-message ${error.startsWith('Az eredményt') ? 'success-message' : ''}`}>
              {error}
            </div>
          )}

          <ColorGuide />

          {canOfferHint && (
            <HintPanel
              hintLevel={hintLevel}
              hintAlreadyUsed={hintAlreadyUsed}
              hintLoading={hintLoading}
              hints={hints}
              onRequestHint={requestHint}
            />
          )}

          <GuessBoard
            guesses={guesses}
            maxAttempts={maxAttempts}
            gameStatus={gameStatus}
            answer={answer}
            onShare={shareResult}
          />
        </section>

        <BottomNote countriesCount={countries.length} />
      </main>

      <AppFooter />
    </div>
  );
}

export default App;
