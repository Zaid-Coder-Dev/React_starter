import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ClubCard from "../../components/ClubCard/ClubCard";

export default function ClubList() {
  const clubs = useSelector((state) => state.clubs.clubs);
  const leagues = useSelector((state) => state.leagues.leagues);
  const players = useSelector((state) => state.players.players);
  const [leagueId, setLeagueId] = useState("Tous");
  const [minPlayers, setMinPlayers] = useState(0);
  const [order, setOrder] = useState("asc");

  const list = clubs
    .filter((c) => leagueId === "Tous" || c.leagueId === Number(leagueId))
    .filter(
      (c) => players.filter((p) => p.clubId === c.id).length >= minPlayers,
    )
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
          <h1>Clubs</h1>
          <p className="subline">{clubs.length} club(s)</p>
        </div>
        <Link className="primary-btn" to="/addclub">
          ＋ Ajouter un club
        </Link>
      </div>
      <div className="filters">
        <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)}>
          <option value="Tous">Tous les championnats</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
        <select
          value={minPlayers}
          onChange={(e) => setMinPlayers(Number(e.target.value))}
        >
          <option value="0">Nombre de joueurs : tous</option>
          <option value="1">Au moins 1 joueur</option>
          <option value="2">Au moins 2 joueurs</option>
          <option value="3">Au moins 3 joueurs</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Ordre croissant</option>
          <option value="desc">Ordre décroissant</option>
        </select>
      </div>
      <div className="entity-grid">
        {list.map((c) => (
          <ClubCard key={c.id} club={c} />
        ))}
      </div>
    </section>
  );
}
