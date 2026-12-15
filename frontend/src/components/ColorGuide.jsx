export default function ColorGuide() {
  return (
    <section className="color-guide" aria-label="Színmagyarázat">
      <div className="color-guide-heading">
        <h2 className="color-guide-title">SZÍNMAGYARÁZAT</h2>
        <span className="color-guide-caption">A TIPPEK ÉRTELMEZÉSE</span>
      </div>
      <div className="color-guide-items">
        <div className="color-guide-item guide-correct">
          <b>HELYES</b><span>Pontos egyezés</span>
        </div>
        <div className="color-guide-item guide-partial">
          <b>RÉSZLEGES</b><span>Részleges egyezés</span>
        </div>
        <div className="color-guide-item guide-wrong">
          <b>ELTÉRŐ</b><span>Nincs egyezés</span>
        </div>
      </div>
      <p className="direction-guide">↑ / ↓ A keresett ország értéke nagyobb vagy kisebb a tippednél.</p>
    </section>
  );
}
