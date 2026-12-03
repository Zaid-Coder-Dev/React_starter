import "./HogwartsStatistics.css";

// Design seulement : valeurs fixes (plus tard : calculées depuis le store)
const houses = [
  { name: "Gryffondor", students: 3, points: 345, className: "house-gryffondor" },
  { name: "Serpentard", students: 2, points: 155, className: "house-serpentard" },
  { name: "Serdaigle", students: 2, points: 145, className: "house-serdaigle" },
  { name: "Poufsouffle", students: 1, points: 90, className: "house-poufsouffle" },
];

const maxPoints = 345;

function HogwartsStatistics() {
  return (
    <section className="stats">
      <h2 className="stats-title">Tableau de bord</h2>

      <div className="stats-row">
        <span>Élèves inscrits</span>
        <strong>8</strong>
      </div>
      <div className="stats-row">
        <span>Points cumulés</span>
        <strong>735</strong>
      </div>
      <div className="stats-row">
        <span>Élève en tête</span>
        <strong>Harry Potter (150)</strong>
      </div>

      <h3 className="stats-subtitle">Élèves par maison</h3>
      {houses.map((house) => (
        <div className="stats-row" key={house.name}>
          <span>{house.name}</span>
          <strong>{house.students}</strong>
        </div>
      ))}

      <h3 className="stats-subtitle">Classement des maisons</h3>
      {houses.map((house) => (
        <div className="stats-rank" key={house.name}>
          <span className="stats-rank-name">{house.name}</span>
          <div className="stats-rank-track">
            <div
              className={"stats-rank-bar " + house.className}
              style={{ width: (house.points / maxPoints) * 100 + "%" }}
            ></div>
          </div>
          <strong className="stats-rank-points">{house.points}</strong>
        </div>
      ))}
    </section>
  );
}

export default HogwartsStatistics;
