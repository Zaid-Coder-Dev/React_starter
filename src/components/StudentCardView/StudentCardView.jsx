import { useDispatch } from "react-redux";
import {
  awardPoints,
  removePoints,
  deleteStudent,
} from "../../Redux/studentsSlice";
import "./StudentCardView.css";

function StudentCardView(props) {
  let dispatch = useDispatch();
  let student = props.student;

  return (
    <>
      <h3 className="student_card_name">{student.name}</h3>

      <span
        className={
          "student_card_house house_" + student.house.toLowerCase()
        }
      >
        {student.house}
      </span>

      <p className="student_card_year">Année {student.year}</p>
      <p className="student_card_points">{student.points} pts</p>

      <div className="student_card_buttons">
        <button
          className="student_card_btn btn_plus"
          onClick={() => dispatch(awardPoints(student.id))}
        >
          + 10 pts
        </button>
        <button
          className="student_card_btn btn_minus"
          onClick={() => dispatch(removePoints(student.id))}
        >
          - 10 pts
        </button>
        <button className="student_card_btn btn_light" onClick={props.onEdit}>
          Modifier
        </button>
        <button
          className="student_card_btn btn_light"
          onClick={() => dispatch(deleteStudent(student.id))}
        >
          Supprimer
        </button>
      </div>
    </>
  );
}

export default StudentCardView;
