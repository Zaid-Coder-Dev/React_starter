import { useSelector } from "react-redux";
import StatsSummary from "../StatsSummary/StatsSummary";
import HouseCount from "../HouseCount/HouseCount";
import HouseRanking from "../HouseRanking/HouseRanking";
import "./HogwartsStatistics.css";

function HogwartsStatistics() {
  let students = useSelector((state) => state.students);
  let houses = ["Gryffondor", "Serpentard", "Serdaigle", "Poufsouffle"];

  let totalStudents = students.length;
  let totalPoints = 0;
  let topStudent = null;
  for (let i = 0; i < students.length; i++) {
    totalPoints = totalPoints + students[i].points;
    if (topStudent === null || students[i].points > topStudent.points) {
      topStudent = students[i];
    }
  }

  let houseStats = houses
    .map((house) => {
      let houseStudents = students.filter((s) => s.house === house);
      return {
        name: house,
        count: houseStudents.length,
        points: houseStudents.reduce((sum, s) => sum + s.points, 0),
      };
    })
    .sort((a, b) => b.points - a.points);

  return (
    <section className="stats">
      <h2 className="stats_title">Tableau de bord</h2>

      <StatsSummary
        totalStudents={totalStudents}
        totalPoints={totalPoints}
        topStudent={topStudent}
      />
      <HouseCount houseStats={houseStats} />
      <HouseRanking houseStats={houseStats} />
    </section>
  );
}

export default HogwartsStatistics;
