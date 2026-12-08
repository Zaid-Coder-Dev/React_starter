import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateStudent } from "../../Redux/studentsSlice";
import "./StudentCardEdit.css";

function StudentCardEdit(props) {
  let dispatch = useDispatch();
  let houses = ["Gryffondor", "Serpentard", "Serdaigle", "Poufsouffle"];

  let [name, setName] = useState(props.student.name);
  let [house, setHouse] = useState(props.student.house);
  let [year, setYear] = useState(props.student.year);
  let [error, setError] = useState("");

  let saveChanges = () => {
    if (name.trim() === "") {
      setError("Le nom est obligatoire");
      return;
    }
    dispatch(
      updateStudent({
        id: props.student.id,
        name: name.trim(),
        house: house,
        year: Number(year),
      })
    );
    props.onClose();
  };

  return (
    <>
      <input
        className="student_card_input"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {error && <p className="student_card_error">{error}</p>}

      <select
        className="student_card_input"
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
        className="student_card_input"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      >
        {[1, 2, 3, 4, 5, 6, 7].map((y) => (
          <option key={y} value={y}>
            Année {y}
          </option>
        ))}
      </select>

      <div className="student_card_buttons">
        <button className="student_card_btn btn_plus" onClick={saveChanges}>
          Enregistrer
        </button>
        <button className="student_card_btn btn_light" onClick={props.onClose}>
          Annuler
        </button>
      </div>
    </>
  );
}

export default StudentCardEdit;
