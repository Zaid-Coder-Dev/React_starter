import { createSlice } from "@reduxjs/toolkit";

const budgetSlice = createSlice({
  name: "budget",

  initialState: {
    montant: 0
  },

  reducers: {
    AjouterBudget: (state, action) => {
      state.montant += action.payload;
    }
  }
});

export const { AjouterBudget } = budgetSlice.actions;

export default budgetSlice.reducer;