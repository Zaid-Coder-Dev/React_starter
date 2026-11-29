import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deletePlayer } from "../../redux/actions";
import PlayerPhoto from "../PlayerPhoto/PlayerPhoto";

export default function PlayerCard(props) {
  const dispatch = useDispatch();
  const clubs = useSelector((state) => state.clubs.clubs);
  const club = clubs.find((c) => c.id === props.player.clubId);

  return (
    <article className="entity-card player-card">
      <PlayerPhoto player={props.player} size="card" />
      <div className="player-card-body">
        <span className="card-tag">{props.player.position}</span>
        <h3>{props.player.name}</h3>
        <p className="muted">
          N° {props.player.number} · {club ? club.name : ""}
        </p>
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
      </div>
    </article>
  );
}
