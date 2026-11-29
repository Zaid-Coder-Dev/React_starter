import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ClubLogo from "../../components/ClubLogo/ClubLogo";
import "./Home.css";

export default function Home() {
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);
  const matchs = useSelector((state) => state.matchs.matchs);

  const upcoming = matchs.filter((m) => m.status === "À venir");
  const logos = clubs.filter((c) => c.logo.startsWith("/")).slice(0, 6);

  return (
    <main className="home-page">
      <section className="hero">
        <div>
          <p className="eyebrow">TABLEAU DE BORD / SAISON 2026–27</p>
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
        <div className="hero-logos">
          {logos.map((c) => (
            <ClubLogo key={c.id} club={c} size="large" />
          ))}
        </div>
      </section>

      <section className="stats-grid">
        <Link to="/leagues" className="stat-card">
          <span>🏆</span>
          <small>Championnats</small>
          <strong>{leagues.length}</strong>
        </Link>
        <Link to="/clubs" className="stat-card">
          <span>🛡️</span>
          <small>Clubs</small>
          <strong>{clubs.length}</strong>
        </Link>
        <Link to="/players" className="stat-card">
          <span>👟</span>
          <small>Joueurs</small>
          <strong>{players.length}</strong>
        </Link>
        <Link to="/matchs" className="stat-card">
          <span>📅</span>
          <small>Matchs à venir</small>
          <strong>{upcoming.length}</strong>
        </Link>
      </section>

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">CALENDRIER</p>
            <h2>5 prochains matchs</h2>
          </div>
          <Link to="/matchs">Tous les matchs →</Link>
        </div>
        <div className="upcoming-list">
          {[...upcoming]
            .sort((a, b) => a.date.localeCompare(b.date))
            .slice(0, 5)
            .map((m) => (
              <div className="upcoming-row" key={m.id}>
                <span>{m.date}</span>
                <strong className="team-cell">
                  <ClubLogo
                    club={clubs.find((c) => c.id === m.homeClubId)}
                    size="small"
                  />
                  {clubs.find((c) => c.id === m.homeClubId).name}
                </strong>
                <b>VS</b>
                <strong className="team-cell">
                  <ClubLogo
                    club={clubs.find((c) => c.id === m.awayClubId)}
                    size="small"
                  />
                  {clubs.find((c) => c.id === m.awayClubId).name}
                </strong>
                <small>À venir</small>
              </div>
            ))}
        </div>
      </section>
    </main>
  );
}
