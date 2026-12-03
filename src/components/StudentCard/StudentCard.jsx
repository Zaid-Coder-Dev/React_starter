import "./StudentCard.css";

function StudentCard({ student }) {
  // ex : "Poufsouffle" -> classe "house-poufsouffle"
  const houseClass = "house-" + student.house.toLowerCase();

  return (
    <article className={"student-card " + houseClass}>
      <h3 className="student-card-name">{student.name}</h3>

      <span className={"student-card-house " + houseClass}>
        {student.house}
      </span>

      <p className="student-card-year">Année {student.year}</p>
      <p className="student-card-points">{student.points} pts</p>

      <div className="student-card-buttons">
        <button className="student-card-btn btn-plus">+ 10 pts</button>
        <button className="student-card-btn btn-minus">- 10 pts</button>
        <button className="student-card-btn btn-light">Modifier</button>
        <button className="student-card-btn btn-light">Supprimer</button>
      </div>
    </article>
  );
}

export default StudentCard;
