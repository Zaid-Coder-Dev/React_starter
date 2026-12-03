import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  house: "Gryffondor",
  year: "1",
  errors: {},
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    // payload : { field: "name", value: "Ginny" }
    updateFormField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    },

    // payload : { name: "Le nom est obligatoire" }
    setFormErrors: (state, action) => {
      state.errors = action.payload;
    },

    resetForm: () => initialState,
  },
});

export const { updateFormField, setFormErrors, resetForm } = formSlice.actions;
export default formSlice.reducer;
