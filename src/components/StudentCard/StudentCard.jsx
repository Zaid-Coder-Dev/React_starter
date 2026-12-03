import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  awardPoints,
  removePoints,
  deleteStudent,
  updateStudent,
} from "../../Redux/studentsSlice";
import { houses } from "../../houses";
import "./StudentCard.css";

function StudentCard({ student }) {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(student.name);
  const [house, setHouse] = useState(student.house);
  const [year, setYear] = useState(student.year);
  const [error, setError] = useState("");

  const houseClass = "house-" + student.house.toLowerCase();

  const startEditing = () => {
    setName(student.name);
    setHouse(student.house);
    setYear(student.year);
    setError("");
    setIsEditing(true);
  };

  const saveChanges = () => {
    if (name.trim() === "") {
      setError("Le nom est obligatoire");
      return;
    }
    dispatch(
      updateStudent({
        id: student.id,
        name: name.trim(),
        house: house,
        year: Number(year),
      })
    );
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <article className={"student-card " + houseClass}>
        <input
          className="student-card-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {error && <p className="student-card-error">{error}</p>}

        <select
          className="student-card-input"
          value={house}
          onChange={(e) => setHouse(e.target.value)}
        >
          {houses.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>

        <select
          className="student-card-input"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((y) => (
            <option key={y} value={y}>
              Année {y}
            </option>
          ))}
        </select>

        <div className="student-card-buttons">
          <button className="student-card-btn btn-plus" onClick={saveChanges}>
            Enregistrer
          </button>
          <button
            className="student-card-btn btn-light"
            onClick={() => setIsEditing(false)}
          >
            Annuler
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className={"student-card " + houseClass}>
      <h3 className="student-card-name">{student.name}</h3>

      <span className={"student-card-house " + houseClass}>
        {student.house}
      </span>

      <p className="student-card-year">Année {student.year}</p>
      <p className="student-card-points">{student.points} pts</p>

      <div className="student-card-buttons">
        <button
          className="student-card-btn btn-plus"
          onClick={() => dispatch(awardPoints(student.id))}
        >
          + 10 pts
        </button>
        <button
          className="student-card-btn btn-minus"
          onClick={() => dispatch(removePoints(student.id))}
        >
          - 10 pts
        </button>
        <button className="student-card-btn btn-light" onClick={startEditing}>
          Modifier
        </button>
        <button
          className="student-card-btn btn-light"
          onClick={() => dispatch(deleteStudent(student.id))}
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}

export default StudentCard;
