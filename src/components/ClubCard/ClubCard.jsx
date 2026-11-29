import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteClub } from "../../redux/actions";
import ClubLogo from "../ClubLogo/ClubLogo";

export default function ClubCard(props) {
  const dispatch = useDispatch();
  const leagues = useSelector((state) => state.leagues.leagues);
  const league = leagues.find((l) => l.id === props.club.leagueId);

  return (
    <article className="entity-card center-card">
      <ClubLogo club={props.club} size="large" />
      <h3>{props.club.name}</h3>
      <p className="muted">
        {props.club.city}, {props.club.country}
      </p>
      {league && <span className="card-tag">{league.name}</span>}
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
