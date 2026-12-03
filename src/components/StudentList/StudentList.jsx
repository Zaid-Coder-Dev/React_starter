import { useSelector } from "react-redux";
import StudentCard from "../StudentCard/StudentCard";
import "./StudentList.css";

function StudentList() {
  const students = useSelector((state) => state.students);
  const filters = useSelector((state) => state.filters);

  const visibleStudents = students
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
    <section className="student-list">
      <h2 className="student-list-title">
        Liste des élèves
        <span className="student-list-count">{visibleStudents.length}</span>
      </h2>

      {visibleStudents.length === 0 ? (
        <p className="student-list-empty">Aucun élève trouvé.</p>
      ) : (
        <div className="student-list-grid">
          {visibleStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentList;
