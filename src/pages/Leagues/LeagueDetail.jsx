import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

export default function LeagueDetail() {
  const { id } = useParams();
  const league = useSelector((state) =>
    state.leagues.leagues.find((l) => l.id === Number(id)),
  );
  const clubs = useSelector((state) => state.clubs.clubs);
  const matchs = useSelector((state) => state.matchs.matchs);

  if (!league) return <p className="empty">Championnat introuvable.</p>;

  const fields = [
    ["Nombre de matchs", matchs.filter((m) => m.leagueId === league.id).length],
    ["Nombre de clubs", clubs.filter((c) => c.leagueId === league.id).length],
    ["Pays", league.country],
    ["Saison", league.season],
    ["Année", league.year],
    ["Statut", league.status],
  ];

  return (
    <section className="detail-page">
      <Link className="back-link" to="/leagues">
        ← Retour aux championnats
      </Link>
      <div className="detail-card">
        <p className="eyebrow">FIFA MANAGER / DÉTAIL</p>
        <div className="detail-title">
          <h1>{league.name}</h1>
        </div>
        <div className="detail-grid">
          {fields.map((f) => (
            <div className="detail-field" key={f[0]}>
              <span>{f[0]}</span>
              <strong>{f[1]}</strong>
            </div>
          ))}
        </div>
        <Link className="primary-btn" to={"/leagues/" + league.id + "/edit"}>
          Modifier
        </Link>
      </div>
    </section>
  );
}
