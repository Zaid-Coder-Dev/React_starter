import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./home.css";

export default function Home() {
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);
  const matchs = useSelector((state) => state.matchs.matchs);
  const upcoming = [...matchs]
    .filter((x) => x.status === "À venir")
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);
  const club = (id) => clubs.find((x) => x.id === id)?.name || "Club";
  return (
    <main className="home-page">
      <section className="hero">
        <div>
          <p className="eyebrow">CENTRE DE CONTRÔLE / SAISON 2026–27</p>
          <h1>
            Le football,
            <br />
            <span>en un seul endroit.</span>
          </h1>
          <p>
            Gérez vos championnats, vos clubs, vos joueurs et vos rencontres.
          </p>
          <Link to="/leagues" className="hero-link">
            Explorer les championnats ↗
          </Link>
        </div>
        <div className="hero-ball">⚽</div>
      </section>
      <section className="stats-grid">
        {[
          ["Championnats", leagues.length, "/leagues", "🏆"],
          ["Clubs", clubs.length, "/clubs", "🛡️"],
          ["Joueurs", players.length, "/players", "👟"],
          [
            "Matchs à venir",
            matchs.filter((x) => x.status === "À venir").length,
            "/matchs",
            "📅",
          ],
        ].map(([label, value, path, icon]) => (
          <Link to={path} className="stat-card" key={label}>
            <span>{icon}</span>
            <small>{label}</small>
            <strong>{value}</strong>
            <em>Voir la liste →</em>
          </Link>
        ))}
      </section>
      <section className="upcoming">
        <div className="section-head">
          <div>
            <p className="eyebrow">CALENDRIER</p>
            <h2>Prochains matchs</h2>
          </div>
          <Link to="/matchs">Tous les matchs →</Link>
        </div>
        <div className="upcoming-list">
          {upcoming.map((match) => (
            <div className="upcoming-row" key={match.id}>
              <span>{match.date}</span>
              <strong>{club(match.homeClubId)}</strong>
              <b>VS</b>
              <strong>{club(match.awayClubId)}</strong>
              <small>À venir</small>
            </div>
          ))}
          {!upcoming.length && <p className="empty">Aucun match à venir.</p>}
        </div>
      </section>
    </main>
  );
}
