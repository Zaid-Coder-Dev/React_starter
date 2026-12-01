import { createSlice } from "@reduxjs/toolkit";

const depenseSlice = createSlice({
  name: "depense",

  initialState: {
    liste: []
  },

  reducers: {
    AjouterDepense: (state, action) => {
      state.liste.push(action.payload);
    },

    SupprimerDepense: (state, action) => {
      state.liste = state.liste.filter(
        (depense) => depense.id !== action.payload
      );
    }
  }
});

export const { AjouterDepense, SupprimerDepense } = depenseSlice.actions;

export default depenseSlice.reducer;