
import "./SearchFilter.css";

export default function SearchFilter(props) {

    const categories = ["Toutes les potions", "Soin", "Magie", "Protection"];

    return (
        <div className="search-filter">

            <div className="filter-buttons">
                {categories.map(c => (
                    <button
                        key={c}
                        className={props.category === c ? "active" : ""}
                        onClick={() => props.setCategory(c)}
                    >
                        {c}
                    </button>
                ))}

                <button
                    className={props.favoritesOnly ? "active" : ""}
                    onClick={() => props.setFavoritesOnly(!props.favoritesOnly)}
                >
                    ♡ Favoris
                </button>
            </div>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Rechercher une potion..."
                    value={props.search}
                    onChange={e => props.setSearch(e.target.value)}
                />
            </div>

            <div className="order">
                <select
                    value={props.sort}
                    onChange={e => props.setSort(e.target.value)}
                >
                    <option value="">Trier par prix</option>
                    <option value="asc">Prix croissant</option>
                    <option value="desc">Prix décroissant</option>
                </select>
            </div>

        </div>
    );
}
