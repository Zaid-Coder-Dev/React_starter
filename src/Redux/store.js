import { configureStore } from "@reduxjs/toolkit";
import budgetSlice from './budgetSlice';
import depenseSlice from './depenseSlice';

const store = configureStore({
  reducer: {
    budgets:budgetSlice,
    depenses:depenseSlice
  }
});

export default store;