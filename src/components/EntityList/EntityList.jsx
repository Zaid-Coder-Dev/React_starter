import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import * as A from "../../redux/actions";
import "./entityList.css";

const labels = {
  leagues: "Championnats",
  clubs: "Clubs",
  players: "Joueurs",
  matchs: "Matchs",
};
export default function EntityList({ type }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state[type][type]);
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");
  const [order, setOrder] = useState("asc");

  const filtered = useMemo(() => {
    let result = items.filter((item) =>
      JSON.stringify(item).toLowerCase().includes(search.toLowerCase()),
    );
    if (type === "clubs" && filter !== "Tous")
      result = result.filter((item) => String(item.leagueId) === filter);
    if (type === "players" && filter !== "Tous")
      result = result.filter((item) => String(item.clubId) === filter);
    if (type === "matchs" && filter !== "Tous")
      result = result.filter((item) => item.status === filter);
    if (type === "leagues" && filter !== "Tous")
      result = result.filter((item) => item.status === filter);
    return [...result].sort(
      (a, b) =>
        String(a.name || a.date || "").localeCompare(
          String(b.name || b.date || ""),
        ) * (order === "asc" ? 1 : -1),
    );
  }, [items, search, filter, order, type]);

  function remove(id) {
    if (!window.confirm("Voulez-vous vraiment supprimer cet élément ?")) return;
    dispatch(
      type === "leagues"
        ? A.deleteLeague(id)
        : type === "clubs"
          ? A.deleteClub(id)
          : type === "players"
            ? A.deletePlayer(id)
            : A.deleteMatch(id),
    );
  }

  function nameOfClub(id) {
    return clubs.find((x) => x.id === id)?.name || "Club";
  }
  function nameOfLeague(id) {
    return leagues.find((x) => x.id === id)?.name || "Championnat";
  }
  function nameOfPlayer(id) {
    return players.find((x) => x.id === id)?.name || "Joueur";
  }

  return (
    <section className="list-page">
      <div className="list-heading">
        <div>
          <p className="eyebrow">FIFA MANAGER / GESTION</p>
          <h1>{labels[type]}</h1>
          <p className="subline">{items.length} élément(s) enregistré(s)</p>
        </div>
        <Link
          className="primary-btn"
          to={
            "/add" +
            (type === "leagues"
              ? "League"
              : type === "clubs"
                ? "club"
                : type === "players"
                  ? "player"
                  : "Match")
          }
        >
          ＋ Ajouter
        </Link>
      </div>
      <div className="filters">
        <input
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="Tous">Tous</option>
          {type === "clubs" &&
            leagues.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          {type === "players" &&
            clubs.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          {type === "matchs" &&
            ["À venir", "Terminé", "En cours"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          {type === "leagues" &&
            ["active", "suspendu"].map((x) => <option key={x}>{x}</option>)}
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Ordre croissant</option>
          <option value="desc">Ordre décroissant</option>
        </select>
      </div>
      <div className="entity-grid">
        {filtered.map((item) => (
          <article className="entity-card" key={item.id}>
            {type === "clubs" && (
              <div className="entity-icon">{item.logo || "⚽"}</div>
            )}
            {type === "players" && (
              <div className="entity-icon">{item.photo || "⚽"}</div>
            )}
            {type === "leagues" && (
              <span className="card-tag">{item.status}</span>
            )}
            {type === "matchs" ? (
              <>
                <p className="card-tag">{item.status}</p>
                <h3>
                  {nameOfClub(item.homeClubId)} <span className="vs">VS</span>{" "}
                  {nameOfClub(item.awayClubId)}
                </h3>
                <p>
                  {item.status === "Terminé"
                    ? `${item.homeScore} - ${item.awayScore}`
                    : "Coup d’envoi à venir"}
                </p>
                <p className="muted">
                  {item.date} · {nameOfLeague(item.leagueId)}
                </p>
              </>
            ) : (
              <>
                <h3>{item.name}</h3>
                {type === "leagues" && (
                  <p>
                    {item.country} · {item.season}
                  </p>
                )}
                {type === "clubs" && (
                  <p>
                    {item.city}, {item.country}
                    <br />
                    <span className="muted">{nameOfLeague(item.leagueId)}</span>
                  </p>
                )}
                {type === "players" && (
                  <p>
                    {item.position} · N° {item.number || "—"}
                    <br />
                    <span className="muted">{nameOfClub(item.clubId)}</span>
                  </p>
                )}
              </>
            )}
            <div className="card-actions">
              <Link to={`/${type}/${item.id}`}>Détails</Link>
              <Link to={`/${type}/${item.id}/edit`}>Modifier</Link>
              <button onClick={() => remove(item.id)}>Supprimer</button>
            </div>
          </article>
        ))}
        {!filtered.length && <p className="empty">Aucun résultat trouvé.</p>}
      </div>
    </section>
  );
}
