import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import PlayerCard from "../../components/PlayerCard/PlayerCard";

export default function PlayerList() {
  const players = useSelector((state) => state.players.players);
  const clubs = useSelector((state) => state.clubs.clubs);
  const [clubId, setClubId] = useState("Tous");
  const [order, setOrder] = useState("asc");

  const list = players
    .filter((p) => clubId === "Tous" || p.clubId === Number(clubId))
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
          <h1>Joueurs</h1>
          <p className="subline">{players.length} joueur(s)</p>
        </div>
        <Link className="primary-btn" to="/addplayer">
          ＋ Ajouter un joueur
        </Link>
      </div>
      <div className="filters">
        <select value={clubId} onChange={(e) => setClubId(e.target.value)}>
          <option value="Tous">Tous les clubs</option>
          {clubs.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Ordre croissant</option>
          <option value="desc">Ordre décroissant</option>
        </select>
      </div>
      <div className="entity-grid">
        {list.map((p) => (
          <PlayerCard key={p.id} player={p} />
        ))}
      </div>
    </section>
  );
}
