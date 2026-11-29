import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deletePlayer } from "../../redux/actions";

export default function PlayerCard(props) {
  const dispatch = useDispatch();

  return (
    <article className="entity-card">
      <div className="entity-icon">{props.player.photo}</div>
      <h3>{props.player.name}</h3>
      <p>N° {props.player.number}</p>
      <div className="card-actions">
        <Link to={"/players/" + props.player.id}>Détails</Link>
        <Link to={"/players/" + props.player.id + "/edit"}>Modifier</Link>
        <button
          onClick={() =>
            window.confirm("Supprimer ce joueur ?") &&
            dispatch(deletePlayer(props.player.id))
          }
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
