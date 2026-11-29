import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteMatch } from "../../redux/actions";

export default function MatchCard(props) {
  const dispatch = useDispatch();
  const clubs = useSelector((state) => state.clubs.clubs);

  return (
    <article className="entity-card">
      <span className="card-tag">{props.match.status}</span>
      <h3>
        {clubs.find((c) => c.id === props.match.homeClubId).name}{" "}
        <span className="vs">VS</span>{" "}
        {clubs.find((c) => c.id === props.match.awayClubId).name}
      </h3>
      {props.match.status === "Terminé" && (
        <p>
          {props.match.homeScore} - {props.match.awayScore}
        </p>
      )}
      <p className="muted">
        {props.match.date} · {props.match.time}
      </p>
      <div className="card-actions">
        <Link to={"/matchs/" + props.match.id}>Détails</Link>
        <Link to={"/matchs/" + props.match.id + "/edit"}>Modifier</Link>
        <button
          onClick={() =>
            window.confirm("Supprimer ce match ?") &&
            dispatch(deleteMatch(props.match.id))
          }
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
