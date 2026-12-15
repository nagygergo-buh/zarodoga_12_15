import { flagUrl, formatNumber } from '../utils/country.js';

function StatusIcon({ direction }) {
  if (direction === 'up') return <span className="direction">↑</span>;
  if (direction === 'down') return <span className="direction">↓</span>;
  return null;
}

function FeedbackCell({ status, children, direction, title }) {
  return (
    <div className={`feedback-cell ${status}`} title={title}>
      {children}
      <StatusIcon direction={direction} />
    </div>
  );
}

function GuessRow({ result, isNewest = false }) {
  const { guess, feedback, correct } = result;
  const flag = flagUrl(guess.id, 'w320');

  return (
    <div className={`guess-row ${correct ? 'winning-row' : ''} ${isNewest ? 'new-guess' : ''}`}>
      <div className={`country-cell ${correct ? 'correct' : ''}`}>
        {flag && <img className="country-flag-backdrop" src={flag} alt="" aria-hidden="true" />}
        {correct && <span className="country-dot">★</span>}
        <span className="country-name">{guess.name}</span>
      </div>
      <FeedbackCell status={feedback.region.status}>
        <span>{feedback.region.value}</span>
      </FeedbackCell>
      <FeedbackCell status={feedback.population.status} direction={feedback.population.direction}>
        <span>{formatNumber(feedback.population.value)}</span>
      </FeedbackCell>
      <FeedbackCell status={feedback.area.status} direction={feedback.area.direction}>
        <span>{formatNumber(feedback.area.value)} km²</span>
      </FeedbackCell>
      <FeedbackCell status={feedback.flagColors.status}>
        <span className="color-list">
          {feedback.flagColors.value.map((color) => (
            <span className={`color-chip ${feedback.flagColors.matched.includes(color) ? 'matched' : ''}`} key={color}>
              {color}
            </span>
          ))}
        </span>
      </FeedbackCell>
    </div>
  );
}

function ResultBanner({ gameStatus, answer, guesses }) {
  if (gameStatus === 'won') {
    return (
      <div className="result-banner win-banner">
        <span className="result-icon">✦</span>
        <div>
          <strong>Helyes válasz!</strong>
          <p>A keresett ország: {answer}. {guesses.length} próbálkozásból találtad ki.</p>
        </div>
      </div>
    );
  }

  if (gameStatus === 'lost') {
    return (
      <div className="result-banner lose-banner">
        <span className="result-icon">↗</span>
        <div>
          <strong>Elfogytak a próbálkozások</strong>
          <p>A keresett ország: <b>{answer}</b>. Indíts egy új játékot egy másik véletlen feladványért!</p>
        </div>
      </div>
    );
  }

  return null;
}

export default function GuessBoard({ guesses, maxAttempts, gameStatus, answer, onShare }) {
  return (
    <>
      <ResultBanner gameStatus={gameStatus} answer={answer} guesses={guesses} />

      <div className="table-heading">
        <div>
          <span className="table-kicker">TIPPEK ÉS VISSZAJELZÉSEK</span>
          <span className="table-count">{guesses.length} / {maxAttempts}</span>
        </div>
      </div>

      {guesses.length === 0 ? (
        <div className="empty-board">
          <strong>Még nincs tipped</strong>
          <p>Válassz egy országot fent, és nézd meg, mennyire közel jársz!</p>
        </div>
      ) : (
        <div className="guess-board-wrap">
          <div className="guess-board">
            <div className="guess-header">
              <div>ORSZÁG</div><div>FÖLDRÉSZ</div><div>NÉPESSÉG</div><div>TERÜLET</div><div>ZÁSZLÓ SZÍNEI</div>
            </div>
            <div className="guess-list">
              {guesses.map((result, index) => (
                <GuessRow result={result} isNewest={index === 0} key={result.guess.id} />
              ))}
            </div>
          </div>
          <div className="mobile-scroll-hint">← A táblázat oldalra görgethető →</div>
        </div>
      )}

      {guesses.length > 0 && (
        <div className="share-row">
          <button className="share-button" onClick={onShare}>Eredmény megosztása ↗</button>
        </div>
      )}
    </>
  );
}
