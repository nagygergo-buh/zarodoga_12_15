import { flagUrl } from '../utils/country.js';

export default function GuessForm({
  input,
  onInputChange,
  onSubmit,
  inputRef,
  suggestionsOpen,
  onSuggestionsOpen,
  onSuggestionsClose,
  filteredCountries,
  onChooseCountry,
  ended,
  submitting,
  hintLoading,
  remaining,
  maxAttempts
}) {
  return (
    <form className="guess-form" onSubmit={onSubmit}>
      <div className="search-wrap">
        <span className="search-icon">⌕</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          placeholder="Kezdd el beírni egy ország nevét…"
          onChange={(event) => onInputChange(event.target.value)}
          onFocus={onSuggestionsOpen}
          onBlur={onSuggestionsClose}
          disabled={ended || submitting || Boolean(hintLoading)}
          autoComplete="off"
          aria-label="Ország keresése"
        />
        {suggestionsOpen && input.trim() && !ended && (
          <div className="suggestion-list">
            {filteredCountries.length > 0 ? filteredCountries.map((country) => {
              const flag = flagUrl(country.id, 'w40');
              return (
                <button type="button" key={country.id} onMouseDown={() => onChooseCountry(country)}>
                  {flag
                    ? <img className="suggestion-flag" src={flag} alt="" aria-hidden="true" />
                    : <span className="suggestion-globe">◎</span>}
                  <span>{country.name}</span>
                  <small>{country.region}</small>
                </button>
              );
            }) : (
              <div className="suggestion-empty">Nincs ilyen ország, vagy már tippeltél rá.</div>
            )}
          </div>
        )}
      </div>
      <div className="submit-stack">
        <div className="attempt-counter attempt-counter-inline">
          <div className="hearts" aria-label={`${remaining} próbálkozás maradt`}>
            {Array.from({ length: maxAttempts }, (_, index) => (
              <span key={index} className={index < remaining ? 'heart active-heart' : 'heart'}>♥</span>
            ))}
          </div>
          <span><b>{remaining}</b> / {maxAttempts} élet</span>
        </div>
        <button type="submit" className="primary-button" disabled={ended || submitting || Boolean(hintLoading) || !input.trim()}>
          {submitting ? 'ELLENŐRZÉS…' : 'TIPP LEADÁSA'} <span>→</span>
        </button>
      </div>
    </form>
  );
}
