import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import PlayerCard from "../../components/PlayerCard/PlayerCard";
import ClubLogo from "../../components/ClubLogo/ClubLogo";

export default function ClubDetail() {
  const { id } = useParams();
  const club = useSelector((state) =>
    state.clubs.clubs.find((c) => c.id === Number(id)),
  );
  const leagues = useSelector((state) => state.leagues.leagues);
  const players = useSelector((state) => state.players.players);
  const matchs = useSelector((state) => state.matchs.matchs);

  if (!club) return <p className="empty">Club introuvable.</p>;

  const squad = players.filter((p) => p.clubId === club.id);
  const played = matchs.filter(
    (m) =>
      m.status === "Terminé" &&
      (m.homeClubId === club.id || m.awayClubId === club.id),
  );
  const won = played.filter((m) =>
    m.homeClubId === club.id
      ? m.homeScore > m.awayScore
      : m.awayScore > m.homeScore,
  );
  const fields = [
    ["Joueurs", squad.length],
    ["Matchs joués", played.length],
    ["Matchs gagnés", won.length],
    ["Abréviation", club.abbreviation],
    ["Pays", club.country],
    ["Ville", club.city],
    ["Championnat", leagues.find((l) => l.id === club.leagueId).name],
  ];

  return (
    <section className="detail-page">
      <Link className="back-link" to="/clubs">
        ← Retour aux clubs
      </Link>
      <div className="detail-card">
        <p className="eyebrow">FIFA MANAGER / DÉTAIL</p>
        <div className="detail-title">
          <ClubLogo club={club} size="large" />
          <h1>{club.name}</h1>
        </div>
        <div className="detail-grid">
          {fields.map((f) => (
            <div className="detail-field" key={f[0]}>
              <span>{f[0]}</span>
              <strong>{f[1]}</strong>
            </div>
          ))}
        </div>
        <Link className="primary-btn" to={"/clubs/" + club.id + "/edit"}>
          Modifier
        </Link>
        <h2>Effectif du club</h2>
        <div className="entity-grid">
          {squad.map((p) => (
            <PlayerCard key={p.id} player={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
