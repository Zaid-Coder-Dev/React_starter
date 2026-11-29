import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import MatchCard from "../../components/MatchCard/MatchCard";

export default function MatchList() {
  const matchs = useSelector((state) => state.matchs.matchs);
  const [status, setStatus] = useState("Tous");
  const [order, setOrder] = useState("asc");

  const list = matchs
    .filter((m) => status === "Tous" || m.status === status)
    .sort((a, b) =>
      order === "asc"
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date),
    );

  return (
    <section className="list-page">
      <div className="list-heading">
        <div>
          <p className="eyebrow">FIFA MANAGER / GESTION</p>
          <h1>Matchs</h1>
          <p className="subline">{matchs.length} match(s)</p>
        </div>
        <Link className="primary-btn" to="/addMatch">
          ＋ Ajouter un match
        </Link>
      </div>
      <div className="filters">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Tous">Tous les statuts</option>
          <option>À venir</option>
          <option>En cours</option>
          <option>Terminé</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Date croissante</option>
          <option value="desc">Date décroissante</option>
        </select>
      </div>
      <div className="entity-grid">
        {list.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
    </section>
  );
}
