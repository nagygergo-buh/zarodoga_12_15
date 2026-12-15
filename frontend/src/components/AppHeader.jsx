export default function AppHeader({
  onNewGame,
  startingGame,
  submitting,
  hintLoading,
  showRules,
  onToggleRules
}) {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="OrszágTipp kezdőlap">
        <span className="brand-mark">◎</span>
        <span>ORSZÁG<span className="brand-accent">TIPP</span></span>
      </a>
      <div className="topbar-right">
        <span className="random-pill"><span className="live-dot" /> VÉLETLEN KÖR</span>
        <button
          className="new-game-button"
          onClick={onNewGame}
          disabled={startingGame || submitting || Boolean(hintLoading)}
        >
          <span>{startingGame ? '…' : '↻'}</span>
          {startingGame ? 'INDÍTÁS…' : 'ÚJ JÁTÉK'}
        </button>
        <button className="icon-button" onClick={onToggleRules} aria-label="Játékszabályok" aria-expanded={showRules}>?</button>
      </div>
    </header>
  );
}
