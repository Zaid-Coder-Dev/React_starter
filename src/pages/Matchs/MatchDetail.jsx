import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import ClubLogo from "../../components/ClubLogo/ClubLogo";

export default function MatchDetail() {
  const { id } = useParams();
  const match = useSelector((state) =>
    state.matchs.matchs.find((m) => m.id === Number(id)),
  );
  const clubs = useSelector((state) => state.clubs.clubs);
  const leagues = useSelector((state) => state.leagues.leagues);
  const players = useSelector((state) => state.players.players);

  if (!match) return <p className="empty">Match introuvable.</p>;

  const home = clubs.find((c) => c.id === match.homeClubId);
  const away = clubs.find((c) => c.id === match.awayClubId);
  const league = leagues.find((l) => l.id === match.leagueId);
  const upcoming = match.status === "À venir";

  function scorers(ids) {
    return upcoming || ids.length === 0
      ? "Aucun"
      : ids.map((i) => players.find((p) => p.id === i).name).join(", ");
  }

  const fields = [
    [
      "Club gagnant",
      match.status !== "Terminé"
        ? "À déterminer"
        : match.homeScore === match.awayScore
          ? "Match nul"
          : match.homeScore > match.awayScore
            ? home.name
            : away.name,
    ],
    ["Championnat", league.name],
    ["Pays", league.country],
    ["Date", match.date + " " + match.time],
    ["Durée (min)", upcoming ? 0 : match.duration],
    ["Statut", match.status],
    ["Club à domicile", home.name],
    ["Score domicile", upcoming ? 0 : match.homeScore],
    ["Buteurs domicile", scorers(match.homeScorers)],
    ["Club à l’extérieur", away.name],
    ["Score extérieur", upcoming ? 0 : match.awayScore],
    ["Buteurs extérieur", scorers(match.awayScorers)],
  ];

  return (
    <section className="detail-page">
      <Link className="back-link" to="/matchs">
        ← Retour aux matchs
      </Link>
      <div className="detail-card">
        <p className="eyebrow">FIFA MANAGER / DÉTAIL</p>
        <div className="match-header">
          <div className="match-team">
            <ClubLogo club={home} size="large" />
            <strong>{home.name}</strong>
          </div>
          <div className="match-big-score">
            {upcoming ? "VS" : match.homeScore + " - " + match.awayScore}
          </div>
          <div className="match-team">
            <ClubLogo club={away} size="large" />
            <strong>{away.name}</strong>
          </div>
        </div>
        <div className="detail-grid">
          {fields.map((f) => (
            <div className="detail-field" key={f[0]}>
              <span>{f[0]}</span>
              <strong>{f[1]}</strong>
            </div>
          ))}
        </div>
        <Link className="primary-btn" to={"/matchs/" + match.id + "/edit"}>
          Modifier
        </Link>
      </div>
    </section>
  );
}
