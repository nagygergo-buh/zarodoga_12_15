export function BottomNote({ countriesCount }) {
  return (
    <section className="bottom-note">
      <div className="note-icon">✧</div>
      <p>
        <b>Egy ország. Tizenkét esély.</b><br />
        Minden új játék indításakor véletlenszerűen választunk egy új feladványt.
      </p>
      <div className="note-stat">
        <strong>{countriesCount}</strong>
        <span>ország az adatbázisban</span>
      </div>
    </section>
  );
}

export function AppFooter() {
  return (
    <footer className="footer">
      <span>ORSZÁGTIPP</span>
      <span>REACT + VITE · EXPRESS API · MARIADB</span>
    </footer>
  );
}
