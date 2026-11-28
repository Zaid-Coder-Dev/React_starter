
import './App.css';
import { useSelector } from "react-redux";
import { useState } from "react";

import Card from './components/Card/card';
import Form from './components/form/form';
import Header from './components/header/header';
import Reinitialisation from './components/Reinitialisation/Reinitialisation';
import SearchFilter from './components/SearchFilter/SearchFilter';
import Stats from './components/stats/stats';

function App() {

    const potions = useSelector(state => state.potions);

    const [category, setCategory] = useState("Toutes les potions");
    const [favoritesOnly, setFavoritesOnly] = useState(false);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");

    let filteredPotions = potions.filter(p => {

        const matchCategory =
            category === "Toutes les potions" ||
            p.category === category.toLowerCase();

        const matchFavorite =
            !favoritesOnly || p.favorite;

        const matchSearch =
            p.name.toLowerCase().includes(search.toLowerCase());

        return matchCategory && matchFavorite && matchSearch;
    });

    if (sort === "asc") {
        filteredPotions.sort((a, b) => a.price - b.price);
    }

    if (sort === "desc") {
        filteredPotions.sort((a, b) => b.price - a.price);
    }

    return (
        <div className='app'>
            <Header />

            <div className="stats">
                <Stats />
            </div>

            <div className="main">
                <div className="left">
                    <Form />
                    <Reinitialisation />
                </div>

                <div className='right'>

                    <SearchFilter
                        category={category}
                        setCategory={setCategory}
                        favoritesOnly={favoritesOnly}
                        setFavoritesOnly={setFavoritesOnly}
                        search={search}
                        setSearch={setSearch}
                        sort={sort}
                        setSort={setSort}
                    />

                    <div className="cards">
                        {filteredPotions.map(potion => (
                            <Card key={potion.id} potion={potion} />
                        ))}
                    </div>

                    {filteredPotions.length === 0 && (
                        <p className="no-potions">Aucune potion trouvée.</p>
                    )}

                </div>
            </div>
        </div>
    );
}

export default App;
