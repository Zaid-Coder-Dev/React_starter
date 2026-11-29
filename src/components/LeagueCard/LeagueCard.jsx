import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteLeague } from "../../redux/actions";

export default function LeagueCard(props) {
  const dispatch = useDispatch();

  return (
    <article className="entity-card">
      <span className="card-tag">{props.league.status}</span>
      <h3>{props.league.name}</h3>
      <p>
        {props.league.country} · {props.league.season}
      </p>
      <div className="card-actions">
        <Link to={"/leagues/" + props.league.id}>Détails</Link>
        <Link to={"/leagues/" + props.league.id + "/edit"}>Modifier</Link>
        <button
          onClick={() =>
            window.confirm("Supprimer ce championnat et ses clubs ?") &&
            dispatch(deleteLeague(props.league.id))
          }
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
