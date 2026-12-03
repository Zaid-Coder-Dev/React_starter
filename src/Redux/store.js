import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "./studentsSlice";
import filtersReducer from "./filtersSlice";
import formReducer from "./formSlice";

const store = configureStore({
  reducer: {
    students: studentsReducer,
    filters: filtersReducer,
    form: formReducer,
  },
});

export default store;
