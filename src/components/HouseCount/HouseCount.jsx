function HouseCount(props) {
  return (
    <div>
      <h3 className="stats_subtitle">Élèves par maison</h3>
      {props.houseStats.map((house) => (
        <div className="stats_row" key={house.name}>
          <span>{house.name}</span>
          <strong>{house.count}</strong>
        </div>
      ))}
    </div>
  );
}

export default HouseCount;
