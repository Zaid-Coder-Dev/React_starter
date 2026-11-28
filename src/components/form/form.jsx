
import './form.css';
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPotion } from "../../redux/actions";

export default function Form() {

    const dispatch = useDispatch();

    const [name, setName] = useState("");
    const [category, setCategory] = useState("soin");
    const [rarity, setRarity] = useState("commune");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);

    const categories = ["soin", "magie", "protection"];
    const rarities = ["commune", "rare", "legendaire"];

    function handleSubmit(e) {
        e.preventDefault();

        if (!name || !price || !image) {
            alert("Veuillez remplir tous les champs et choisir une image");
            return;
        }

        const newPotion = {
            id: Date.now(),
            name: name,
            category: category,
            rarity: rarity,
            price: Number(price),
            favorite: false,
            image: URL.createObjectURL(image)
        };

        dispatch(addPotion(newPotion));

        setName("");
        setCategory("soin");
        setRarity("commune");
        setPrice("");
        setImage(null);
        e.target.reset();
    }

    return (
        <div className="form">
            <h4 className="form_title">Fabriquer une potion</h4>
            <hr/>

            <form onSubmit={handleSubmit}>

                <div className="input">
                    <label htmlFor="name">Nom</label>
                    <input type="text" id="name" placeholder="EX: Philtre de Brume"
                        value={name} onChange={e => setName(e.target.value)} />
                </div>

                <div className="input">
                    <label htmlFor="categorie">Catégorie</label>
                    <select id="categorie" value={category}
                        onChange={e => setCategory(e.target.value)}>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <div className="input">
                    <label htmlFor="rarete">Rareté</label>
                    <select id="rarete" value={rarity}
                        onChange={e => setRarity(e.target.value)}>
                        {rarities.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>

                <div className="input">
                    <label htmlFor="prix">Prix en pièces d'or</label>
                    <input type="number" id="prix" min="1" placeholder="EX: 75"
                        value={price} onChange={e => setPrice(e.target.value)} />
                </div>

                <div className="input">
                    <label htmlFor="image">Image de la potion</label>
                    <input type="file" id="image" accept="image/*"
                        onChange={e => setImage(e.target.files[0])} />
                </div>

                <div className="input">
                    <button type="submit">Fabriquer la potion</button>
                </div>

            </form>
        </div>
    );
}
