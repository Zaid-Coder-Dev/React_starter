import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedHouse: "ALL",
  searchTerm: "",
  sortBy: "name", // name | points | year
  sortOrder: "asc", // asc | desc
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setHouseFilter: (state, action) => {
      state.selectedHouse = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
  },
});

export const { setHouseFilter, setSearchTerm, setSortBy, setSortOrder } =
  filtersSlice.actions;
export default filtersSlice.reducer;
