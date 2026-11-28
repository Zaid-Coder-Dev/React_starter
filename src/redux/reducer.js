const initialState = {
    potions: [
        { id: 1, name: "Potion de Soin Mineur", category: "soin", rarity: "commune", price: 50, favorite: true, image: "/images/soin.svg" },
        { id: 2, name: "Élixir de Mana", category: "magie", rarity: "rare", price: 120, favorite: false, image: "/images/mana.svg" },
        { id: 3, name: "Élixir de Vision Arcane", category: "magie", rarity: "rare", price: 180, favorite: false, image: "/images/arcane.svg" },
        { id: 4, name: "Potion de Nature", category: "soin", rarity: "commune", price: 90, favorite: false, image: "/images/nature.svg" },
        { id: 5, name: "Élixir de Chance Dorée", category: "magie", rarity: "rare", price: 250, favorite: true, image: "/images/chance.svg" },
        { id: 6, name: "Potion de Givre", category: "protection", rarity: "rare", price: 160, favorite: false, image: "/images/glace.svg" },
        { id: 7, name: "Élixir de Feu", category: "magie", rarity: "rare", price: 220, favorite: false, image: "/images/feu.svg" },
        { id: 8, name: "Antidote Mystique", category: "soin", rarity: "commune", price: 75, favorite: false, image: "/images/antidote.svg" },
        { id: 9, name: "Potion de Charme", category: "magie", rarity: "rare", price: 190, favorite: true, image: "/images/charme.svg" },
        { id: 10, name: "Élixir Lunaire", category: "magie", rarity: "legendaire", price: 380, favorite: false, image: "/images/lunaire.svg" },
        { id: 11, name: "Bouclier d'Astralée", category: "protection", rarity: "legendaire", price: 420, favorite: true, image: "/images/bouclier.svg" },
        { id: 12, name: "Élixir Légendaire", category: "protection", rarity: "legendaire", price: 600, favorite: true, image: "/images/legendaire.svg" }
    ]
};


export default function Reducer(state = initialState, action) {
    switch (action.type) {

        case "ADD_POTION":
            return {
                ...state,
                potions: [...state.potions, action.payload]
            };

        case "DELETE_POTION":
            return {
                ...state,
                potions: state.potions.filter(p => p.id !== action.payload)
            };

        case "TOGGLE_FAVORITE":
            return {
                ...state,
                potions: state.potions.map(p => p.id === action.payload ? { ...p, favorite: !p.favorite }: p
                )
            };

        case "RESET_POTIONS":
            return initialState;

        default:
            return state;
    }
}