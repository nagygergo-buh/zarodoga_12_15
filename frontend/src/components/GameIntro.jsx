export function IntroSection() {
  return (
    <section className="intro-section">
      <div className="eyebrow"><span /> A VILÁG EGY ORSZÁBBAL KEVESEBB</div>
      <h1>Fel tudod ismerni<br /><span>a titkos országot?</span></h1>
      <p className="intro-copy">
        Minden új játék véletlenszerű országot sorsol. Minden tipped közelebb visz a megoldáshoz:
        figyeld a tulajdonságokat, és szűkítsd a lehetőségeket!
      </p>
    </section>
  );
}

export function RulesPanel({ onClose }) {
  return (
    <section className="rules-panel">
      <div className="rules-heading">
        <span>JÁTÉKSZABÁLYOK</span>
        <button onClick={onClose} aria-label="Bezárás">×</button>
      </div>
      <p>
        Találd ki a véletlenszerűen kiválasztott titkos országot legfeljebb 12 próbálkozásból.
        A 3., 6. és 9. tipp után egy-egy alkalommal választhatsz egy segítséget. Minden alkalommal
        legfeljebb egy használható, de a segítség kihagyható. Az „Új játék” gomb minden megnyomásakor
        új országot sorsolunk.
      </p>
      <div className="legend-grid">
        <div><i className="legend-swatch correct-swatch" /> <b>Zöld</b><span>Pontos egyezés</span></div>
        <div><i className="legend-swatch partial-swatch" /> <b>Narancs</b><span>Részleges egyezés</span></div>
        <div><i className="legend-swatch wrong-swatch" /> <b>Piros</b><span>Nem egyezik</span></div>
      </div>
      <p className="rule-note">A népesség és a terület mezőben a nyíl mutatja, hogy a keresett ország értéke nagyobb vagy kisebb.</p>
    </section>
  );
}
