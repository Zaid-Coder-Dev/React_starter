import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import LeagueCard from "../../components/LeagueCard/LeagueCard";

export default function LeagueList() {
  const leagues = useSelector((state) => state.leagues.leagues);
  const [status, setStatus] = useState("Tous");
  const [order, setOrder] = useState("asc");

  const list = leagues
    .filter((l) => status === "Tous" || l.status === status)
    .sort((a, b) =>
      order === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name),
    );

  return (
    <section className="list-page">
      <div className="list-heading">
        <div>
          <p className="eyebrow">FIFA MANAGER / GESTION</p>
          <h1>Championnats</h1>
          <p className="subline">{leagues.length} championnat(s)</p>
        </div>
        <Link className="primary-btn" to="/addLeague">
          ＋ Ajouter un championnat
        </Link>
      </div>
      <div className="filters">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Tous">Tous les statuts</option>
          <option value="active">active</option>
          <option value="suspendu">suspendu</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Ordre croissant</option>
          <option value="desc">Ordre décroissant</option>
        </select>
      </div>
      <div className="entity-grid">
        {list.map((l) => (
          <LeagueCard key={l.id} league={l} />
        ))}
      </div>
    </section>
  );
}
