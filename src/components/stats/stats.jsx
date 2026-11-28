
import "./stats.css";
import { useSelector } from "react-redux";

export default function Stats() {

    const potions = useSelector(state => state.potions);

    const totalPotions = potions.length;
    const totalFavorites = potions.filter(p => p.favorite).length;
    const totalValue = potions.reduce((total, p) => total + p.price, 0);
    const totalLegendary = potions.filter(p => p.rarity === "legendaire").length;

    return (
        <>
            <div className="stat-card">
                <p className="value">{totalPotions}</p>
                <p className="label">Total des potions</p>
            </div>

            <div className="stat-card">
                <p className="value">{totalFavorites}</p>
                <p className="label">Favoris</p>
            </div>

            <div className="stat-card">
                <p className="value">{totalValue} PO</p>
                <p className="label">Valeur totale</p>
            </div>

            <div className="stat-card">
                <p className="value">{totalLegendary}</p>
                <p className="label">Potions légendaires</p>
            </div>
        </>
    );
}
