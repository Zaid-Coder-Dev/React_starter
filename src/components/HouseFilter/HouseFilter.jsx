import "./HouseFilter.css";

function HouseFilter() {
  return (
    <section className="house-filter">
      <h2 className="house-filter-title">Rechercher &amp; filtrer</h2>

      <select className="house-filter-input">
        <option>Toutes les maisons</option>
        <option>Gryffondor</option>
        <option>Serpentard</option>
        <option>Serdaigle</option>
        <option>Poufsouffle</option>
      </select>

      <input
        className="house-filter-input"
        type="text"
        placeholder="Rechercher un élève..."
      />

      <div className="house-filter-sort">
        <span className="house-filter-sort-label">Trier par :</span>
        <select className="house-filter-input">
          <option>Nom</option>
          <option>Points</option>
          <option>Année</option>
        </select>
        <select className="house-filter-input">
          <option>Croissant</option>
          <option>Décroissant</option>
        </select>
      </div>
    </section>
  );
}

export default HouseFilter;
