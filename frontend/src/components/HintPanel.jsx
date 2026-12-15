import { formatNumber } from '../utils/country.js';

function formatHintValue(hint) {
  if (hint.type === 'population') return `${formatNumber(hint.value)} fő`;
  if (hint.type === 'area') return `${formatNumber(hint.value)} km²`;
  return hint.value;
}

export default function HintPanel({
  hintLevel,
  hintAlreadyUsed,
  hintLoading,
  hints,
  onRequestHint
}) {
  return (
    <section className="hint-panel" aria-live="polite" key={hintLevel}>
      <div className="hint-panel-heading">
        <div>
          <span className="hint-eyebrow">SEGÍTSÉG ELÉRHETŐ</span>
          <h2>{hintLevel * 3}. tipp után</h2>
        </div>
        <span className="hint-limit">{hintAlreadyUsed ? 'FELHASZNÁLVA' : '1 VÁLASZTHATÓ'}</span>
      </div>
      {hintAlreadyUsed ? (
        <p className="hint-status">
          Erre az alkalomra már felhasználtad a segítséget.{' '}
          {hintLevel < 3
            ? `A következő a ${(hintLevel + 1) * 3}. tipp után nyílik meg.`
            : 'Ebben a körben már nem érhető el további segítség.'}
        </p>
      ) : (
        <>
          <p className="hint-description">
            Válassz egy segítséget. Nem kötelező felhasználnod; a lehetőség a következő mérföldkőig marad elérhető.
          </p>
          <div className="hint-buttons">
            <button type="button" onClick={() => onRequestHint('region')} disabled={Boolean(hintLoading)}>
              {hintLoading === 'region' ? '…' : 'Földrész'}
            </button>
            <button type="button" onClick={() => onRequestHint('population')} disabled={Boolean(hintLoading)}>
              {hintLoading === 'population' ? '…' : 'Népesség'}
            </button>
            <button type="button" onClick={() => onRequestHint('area')} disabled={Boolean(hintLoading)}>
              {hintLoading === 'area' ? '…' : 'Terület'}
            </button>
            <button type="button" onClick={() => onRequestHint('flagColors')} disabled={Boolean(hintLoading)}>
              {hintLoading === 'flagColors' ? '…' : 'Zászló színei'}
            </button>
          </div>
        </>
      )}
      {hints.length > 0 && (
        <div className="hint-history">
          {hints.map((hint) => (
            <div className="hint-result" key={`${hint.level}-${hint.type}`}>
              <span>{hint.label}</span>
              <strong>{formatHintValue(hint)}</strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
