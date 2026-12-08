import { ProgressBar } from "../Diagram/Diagram";
import "./HouseRanking.css";

function HouseRanking(props) {
  let maxPoints = props.houseStats[0].points;

  return (
    <div>
      <h3 className="stats_subtitle">Classement des maisons</h3>
      {props.houseStats.map((house) => (
        <div
          className={"house_ranking_row house_" + house.name.toLowerCase()}
          key={house.name}
        >
          <span>{house.name}</span>
          <ProgressBar
            value={maxPoints > 0 ? (house.points / maxPoints) * 100 : 0}
          />
          <strong className="house_ranking_points">{house.points}</strong>
        </div>
      ))}
    </div>
  );
}

export default HouseRanking;
