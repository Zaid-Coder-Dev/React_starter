import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteClub } from "../../redux/actions";

export default function ClubCard(props) {
  const dispatch = useDispatch();

  return (
    <article className="entity-card">
      <div className="entity-icon">{props.club.logo}</div>
      <h3>{props.club.name}</h3>
      <div className="card-actions">
        <Link to={"/clubs/" + props.club.id}>Détails</Link>
        <Link to={"/clubs/" + props.club.id + "/edit"}>Modifier</Link>
        <button
          onClick={() =>
            window.confirm("Supprimer ce club, ses joueurs et ses matchs ?") &&
            dispatch(deleteClub(props.club.id))
          }
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
