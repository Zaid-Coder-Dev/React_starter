import { useDispatch, useSelector } from "react-redux";
import {
  setHouseFilter,
  setSearchTerm,
  setSortBy,
  setSortOrder,
} from "../../Redux/filtersSlice";
import "./HouseFilter.css";

function HouseFilter() {
  let dispatch = useDispatch();
  let filters = useSelector((state) => state.filters);
  let houses = ["Gryffondor", "Serpentard", "Serdaigle", "Poufsouffle"];

  return (
    <section className="house_filter">
      <h2 className="house_filter_title">Rechercher &amp; filtrer</h2>

      <select
        className="house_filter_input"
        value={filters.selectedHouse}
        onChange={(e) => dispatch(setHouseFilter(e.target.value))}
      >
        <option value="ALL">Toutes les maisons</option>
        {houses.map((house) => (
          <option key={house} value={house}>
            {house}
          </option>
        ))}
      </select>

      <input
        className="house_filter_input"
        type="text"
        placeholder="Rechercher un élève..."
        value={filters.searchTerm}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      />

      <div className="house_filter_sort">
        <span className="house_filter_sort_label">Trier par :</span>
        <select
          className="house_filter_input"
          value={filters.sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
        >
          <option value="name">Nom</option>
          <option value="points">Points</option>
          <option value="year">Année</option>
        </select>
        <select
          className="house_filter_input"
          value={filters.sortOrder}
          onChange={(e) => dispatch(setSortOrder(e.target.value))}
        >
          <option value="asc">Croissant</option>
          <option value="desc">Décroissant</option>
        </select>
      </div>
    </section>
  );
}

export default HouseFilter;
