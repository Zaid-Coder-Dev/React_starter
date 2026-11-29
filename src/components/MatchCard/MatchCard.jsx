import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteMatch } from "../../redux/actions";
import ClubLogo from "../ClubLogo/ClubLogo";

export default function MatchCard(props) {
  const dispatch = useDispatch();
  const clubs = useSelector((state) => state.clubs.clubs);
  const home = clubs.find((c) => c.id === props.match.homeClubId);
  const away = clubs.find((c) => c.id === props.match.awayClubId);
  const played = props.match.status !== "À venir";

  return (
    <article className="entity-card">
      <span className="card-tag">{props.match.status}</span>
      <div className="match-row">
        <div className="match-team">
          <ClubLogo club={home} size="medium" />
          <strong>{home.name}</strong>
        </div>
        <div className="match-score">
          {played ? (
            <b>
              {props.match.homeScore} - {props.match.awayScore}
            </b>
          ) : (
            <b className="vs">VS</b>
          )}
        </div>
        <div className="match-team">
          <ClubLogo club={away} size="medium" />
          <strong>{away.name}</strong>
        </div>
      </div>
      <p className="muted center-text">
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
