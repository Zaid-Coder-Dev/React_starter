import { useSelector } from "react-redux";
import { houses } from "../../houses";
import "./HogwartsStatistics.css";

function HogwartsStatistics() {
  const students = useSelector((state) => state.students);

  const totalStudents = students.length;
  const totalPoints = students.reduce((sum, s) => sum + s.points, 0);

  let topStudent = null;
  students.forEach((s) => {
    if (topStudent === null || s.points > topStudent.points) {
      topStudent = s;
    }
  });

  const houseStats = houses
    .map((house) => {
      const houseStudents = students.filter((s) => s.house === house);
      return {
        name: house,
        count: houseStudents.length,
        points: houseStudents.reduce((sum, s) => sum + s.points, 0),
        className: "house-" + house.toLowerCase(),
      };
    })
    .sort((a, b) => b.points - a.points);

  const maxPoints = houseStats[0].points;

  return (
    <section className="stats">
      <h2 className="stats-title">Tableau de bord</h2>

      <div className="stats-row">
        <span>Élèves inscrits</span>
        <strong>{totalStudents}</strong>
      </div>
      <div className="stats-row">
        <span>Points cumulés</span>
        <strong>{totalPoints}</strong>
      </div>
      <div className="stats-row">
        <span>Élève en tête</span>
        <strong>
          {topStudent ? topStudent.name + " (" + topStudent.points + ")" : "-"}
        </strong>
      </div>

      <h3 className="stats-subtitle">Élèves par maison</h3>
      {houseStats.map((house) => (
        <div className="stats-row" key={house.name}>
          <span>{house.name}</span>
          <strong>{house.count}</strong>
        </div>
      ))}

      <h3 className="stats-subtitle">Classement des maisons</h3>
      {houseStats.map((house) => (
        <div className="stats-rank" key={house.name}>
          <span className="stats-rank-name">{house.name}</span>
          <div className="stats-rank-track">
            <div
              className={"stats-rank-bar " + house.className}
              style={{
                width: maxPoints > 0 ? (house.points / maxPoints) * 100 + "%" : "0%",
              }}
            ></div>
          </div>
          <strong className="stats-rank-points">{house.points}</strong>
        </div>
      ))}
    </section>
  );
}

export default HogwartsStatistics;
