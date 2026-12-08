import { useSelector } from "react-redux";
import StudentCard from "../StudentCard/StudentCard";
import "./StudentList.css";

function StudentList() {
  let students = useSelector((state) => state.students);
  let filters = useSelector((state) => state.filters);

  let visibleStudents = students
    .filter(
      (student) =>
        filters.selectedHouse === "ALL" || student.house === filters.selectedHouse
    )
    .filter((student) =>
      student.name.toLowerCase().includes(filters.searchTerm.toLowerCase())
    );

  visibleStudents.sort((a, b) => {
    let result;
    if (filters.sortBy === "name") {
      result = a.name.localeCompare(b.name);
    } else {
      result = a[filters.sortBy] - b[filters.sortBy];
    }
    return filters.sortOrder === "asc" ? result : -result;
  });

  return (
    <section className="student_list">
      <h2 className="student_list_title">
        Liste des élèves
        <span className="student_list_count">{visibleStudents.length}</span>
      </h2>

      {visibleStudents.length === 0 ? (
        <p className="student_list_empty">Aucun élève trouvé.</p>
      ) : (
        <div className="student_list_grid">
          {visibleStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentList;
