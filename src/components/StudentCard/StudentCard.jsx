import { useState } from "react";
import StudentCardView from "../StudentCardView/StudentCardView";
import StudentCardEdit from "../StudentCardEdit/StudentCardEdit";
import "./StudentCard.css";

function StudentCard(props) {
  let [isEditing, setIsEditing] = useState(false);

  let houseClass = "house_" + props.student.house.toLowerCase();

  return (
    <article className={"student_card " + houseClass}>
      {isEditing ? (
        <StudentCardEdit
          student={props.student}
          onClose={() => setIsEditing(false)}
        />
      ) : (
        <StudentCardView
          student={props.student}
          onEdit={() => setIsEditing(true)}
        />
      )}
    </article>
  );
}

export default StudentCard;
