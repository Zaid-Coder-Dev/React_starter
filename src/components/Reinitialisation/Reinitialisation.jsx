import './Reinitialisation.css';
import { useDispatch } from "react-redux";
import { resetPotions } from "../../redux/actions";

export default function Reinitialisation() {

    const dispatch = useDispatch();

    return (
        <div className='reset-card'>
            <h4>Réinitialisation</h4>
            <hr />

            <p>
                Restaure l'état initial de l'atelier : les 3 potions de départ,
                l'inventaire d'ingrédients complet, les filtres et le formulaire.
            </p>

            <button onClick={() => dispatch(resetPotions())}>
                Réinitialiser l'atelier
            </button>
        </div>
    );
}