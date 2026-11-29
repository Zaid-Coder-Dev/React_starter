import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import "./entityDetail.css";

export default function EntityDetail({ type }) {
  const { id } = useParams();
  const item = useSelector((state) =>
    state[type][type].find((x) => String(x.id) === String(id)),
  );
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);
  const matchs = useSelector((state) => state.matchs.matchs);
  if (!item) return <div className="empty">Élément introuvable.</div>;

  const club = (value) => clubs.find((x) => x.id === value);
  const league = (value) => leagues.find((x) => x.id === value);
  const fields =
    type === "leagues"
      ? [
          ["Pays", item.country],
          ["Saison", item.season],
          ["Année", item.year],
          ["Statut", item.status],
          [
            "Nombre de matchs",
            matchs.filter((x) => x.leagueId === item.id).length,
          ],
          [
            "Nombre de clubs",
            clubs.filter((x) => x.leagueId === item.id).length,
          ],
        ]
      : type === "clubs"
        ? [
            ["Abréviation", item.abbreviation],
            ["Pays", item.country],
            ["Ville", item.city],
            ["Championnat", league(item.leagueId)?.name],
            ["Joueurs", players.filter((x) => x.clubId === item.id).length],
            [
              "Matchs joués",
              matchs.filter(
                (x) => x.homeClubId === item.id || x.awayClubId === item.id,
              ).length,
            ],
            [
              "Matchs gagnés",
              matchs.filter(
                (x) =>
                  (x.homeClubId === item.id && x.homeScore > x.awayScore) ||
                  (x.awayClubId === item.id && x.awayScore > x.homeScore),
              ).length,
            ],
          ]
        : type === "players"
          ? [
              ["Pays d’origine", item.country],
              ["Âge", item.age],
              ["Poste", item.position],
              ["Numéro", item.number],
              ["Club", club(item.clubId)?.name],
              ["Matchs joués", item.matches || 0],
              ["Buts", item.goals || 0],
            ]
          : [
              ["Championnat", league(item.leagueId)?.name],
              ["Pays", league(item.leagueId)?.country],
              ["Date", item.date],
              ["Durée", item.status === "À venir" ? 0 : item.duration],
              ["Statut", item.status],
              ["Club à domicile", club(item.homeClubId)?.name],
              [
                "Score domicile",
                item.status === "À venir" ? "—" : item.homeScore,
              ],
              ["Club à l’extérieur", club(item.awayClubId)?.name],
              [
                "Score extérieur",
                item.status === "À venir" ? "—" : item.awayScore,
              ],
              [
                "Vainqueur",
                item.status !== "Terminé"
                  ? "À déterminer"
                  : item.homeScore === item.awayScore
                    ? "Match nul"
                    : item.homeScore > item.awayScore
                      ? club(item.homeClubId)?.name
                      : club(item.awayClubId)?.name,
              ],
            ];
  return (
    <section className="detail-page">
      <Link className="back-link" to={"/" + type}>
        ← Retour à la liste
      </Link>
      <div className="detail-card">
        <p className="eyebrow">FIFA MANAGER / DÉTAIL</p>
        <div className="detail-title">
          {type === "clubs" ? (
            <span>{item.logo}</span>
          ) : type === "players" ? (
            <span>{item.photo || "⚽"}</span>
          ) : null}
          <h1>
            {type === "matchs"
              ? `${club(item.homeClubId)?.name} vs ${club(item.awayClubId)?.name}`
              : item.name}
          </h1>
        </div>
        <div className="detail-grid">
          {fields.map(([label, value]) => (
            <div className="detail-field" key={label}>
              <span>{label}</span>
              <strong>{value ?? "—"}</strong>
            </div>
          ))}
        </div>
        {type === "clubs" && (
          <>
            <h2>Effectif du club</h2>
            <div className="roster">
              {players
                .filter((x) => x.clubId === item.id)
                .map((x) => (
                  <div key={x.id}>
                    ⚽ {x.name} <span>{x.position}</span>
                  </div>
                ))}
            </div>
          </>
        )}
        {type === "leagues" && (
          <>
            <h2>Clubs participants</h2>
            <div className="roster">
              {clubs
                .filter((x) => x.leagueId === item.id)
                .map((x) => (
                  <div key={x.id}>
                    {x.logo} {x.name}
                  </div>
                ))}
            </div>
          </>
        )}
        <Link className="primary-btn" to={`/${type}/${item.id}/edit`}>
          Modifier
        </Link>
      </div>
    </section>
  );
}
