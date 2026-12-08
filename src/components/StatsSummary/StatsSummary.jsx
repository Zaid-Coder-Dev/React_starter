function StatsSummary(props) {
  let top = props.topStudent;

  return (
    <div>
      <div className="stats_row">
        <span>Élèves inscrits</span>
        <strong>{props.totalStudents}</strong>
      </div>
      <div className="stats_row">
        <span>Points cumulés</span>
        <strong>{props.totalPoints}</strong>
      </div>
      <div className="stats_row">
        <span>Élève en tête</span>
        <strong>{top ? top.name + " (" + top.points + ")" : "-"}</strong>
      </div>
    </div>
  );
}

export default StatsSummary;
