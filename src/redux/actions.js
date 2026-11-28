export const addPotion = potion => ({
    type: "ADD_POTION",
    payload: potion
});

export const deletePotion = id => ({
    type: "DELETE_POTION",
    payload: id
});

export const toggleFavorite = id => ({
    type: "TOGGLE_FAVORITE",
    payload: id
});

export const resetPotions = () => ({
    type: "RESET_POTIONS"
});