import StudentCard from "../StudentCard/StudentCard";
import "./StudentList.css";

// Design seulement : élèves fixes (plus tard : useSelector depuis le store)
const students = [
  { id: 1, name: "Cedric Diggory", house: "Poufsouffle", year: 6, points: 90 },
  { id: 2, name: "Cho Chang", house: "Serdaigle", year: 5, points: 65 },
  { id: 3, name: "Draco Malfoy", house: "Serpentard", year: 5, points: 100 },
  { id: 4, name: "Harry Potter", house: "Gryffondor", year: 5, points: 150 },
  { id: 5, name: "Hermione Granger", house: "Gryffondor", year: 5, points: 120 },
  { id: 6, name: "Luna Lovegood", house: "Serdaigle", year: 4, points: 80 },
  { id: 7, name: "Neville Longbottom", house: "Gryffondor", year: 5, points: 75 },
  { id: 8, name: "Pansy Parkinson", house: "Serpentard", year: 5, points: 55 },
];

function StudentList() {
  return (
    <section className="student-list">
      <h2 className="student-list-title">
        Liste des élèves
        <span className="student-list-count">{students.length}</span>
      </h2>

      <div className="student-list-grid">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </section>
  );
}

export default StudentList;
