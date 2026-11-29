import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import PlayerPhoto from "../../components/PlayerPhoto/PlayerPhoto";

export default function PlayerDetail() {
  const { id } = useParams();
  const player = useSelector((state) =>
    state.players.players.find((p) => p.id === Number(id)),
  );
  const clubs = useSelector((state) => state.clubs.clubs);
  const matchs = useSelector((state) => state.matchs.matchs);

  if (!player) return <p className="empty">Joueur introuvable.</p>;

  const fields = [
    [
      "Matchs joués",
      matchs.filter(
        (m) =>
          m.status === "Terminé" &&
          (m.homeClubId === player.clubId || m.awayClubId === player.clubId),
      ).length,
    ],
    [
      "Buts",
      matchs.filter(
        (m) =>
          m.homeScorers.includes(player.id) ||
          m.awayScorers.includes(player.id),
      ).length,
    ],
    ["Pays d’origine", player.country],
    ["Club", clubs.find((c) => c.id === player.clubId).name],
    ["Poste", player.position],
    ["Numéro", player.number],
    ["Âge", player.age],
  ];

  return (
    <section className="detail-page">
      <Link className="back-link" to="/players">
        ← Retour aux joueurs
      </Link>
      <div className="detail-card">
        <p className="eyebrow">FIFA MANAGER / DÉTAIL</p>
        <div className="detail-title">
          <PlayerPhoto player={player} size="large" />
          <h1>{player.name}</h1>
        </div>
        <div className="detail-grid">
          {fields.map((f) => (
            <div className="detail-field" key={f[0]}>
              <span>{f[0]}</span>
              <strong>{f[1]}</strong>
            </div>
          ))}
        </div>
        <Link className="primary-btn" to={"/players/" + player.id + "/edit"}>
          Modifier
        </Link>
      </div>
    </section>
  );
}
