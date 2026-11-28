
import "./card.css";
import { useDispatch } from "react-redux";
import { toggleFavorite, deletePotion } from "../../redux/actions";

export default function Card(props) {
    const potion=props.potion
    const dispatch = useDispatch();

    return (
        <div className="potion-card">

            <div className="potion-image">
                <img src={potion.image} alt={potion.name} />
            </div>

            <div className="potion-info">
                <h3>{potion.name}</h3>
                <p>{potion.category}</p>
                <span>{potion.rarity}</span>

                <h4>{potion.price} pièces d'or</h4>
            </div>

            <div className="potion-actions">
                <button onClick={() => dispatch(toggleFavorite(potion.id))}>
                    {potion.favorite ? "♥" : "♡"}
                </button>

                <button onClick={() => dispatch(deletePotion(potion.id))}>
                    Supprimer
                </button>
            </div>

        </div>
    );
}
