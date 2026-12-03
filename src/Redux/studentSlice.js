import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  { id: 1, name: "Cedric Diggory", house: "Poufsouffle", year: 6, points: 90 },
  { id: 2, name: "Cho Chang", house: "Serdaigle", year: 5, points: 65 },
  { id: 3, name: "Draco Malfoy", house: "Serpentard", year: 5, points: 100 },
  { id: 4, name: "Harry Potter", house: "Gryffondor", year: 5, points: 150 },
  { id: 5, name: "Hermione Granger", house: "Gryffondor", year: 5, points: 120 },
  { id: 6, name: "Luna Lovegood", house: "Serdaigle", year: 4, points: 80 },
  { id: 7, name: "Neville Longbottom", house: "Gryffondor", year: 5, points: 75 },
  { id: 8, name: "Pansy Parkinson", house: "Serpentard", year: 5, points: 55 },
];

const studentsSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    // payload : { name, house, year }
    addStudent: (state, action) => {
      state.push({
        id: Date.now(), // identifiant unique
        name: action.payload.name,
        house: action.payload.house,
        year: action.payload.year,
        points: 0,
      });
    },

    // payload : id de l'élève
    deleteStudent: (state, action) => {
      return state.filter((student) => student.id !== action.payload);
    },

    // payload : id de l'élève
    awardPoints: (state, action) => {
      const student = state.find((s) => s.id === action.payload);
      if (student) {
        student.points += 10;
      }
    },

    // payload : id de l'élève (les points ne deviennent jamais négatifs)
    removePoints: (state, action) => {
      const student = state.find((s) => s.id === action.payload);
      if (student) {
        student.points = Math.max(0, student.points - 10);
      }
    },

    // pour le bouton Modifier, payload : { id, name, house, year }
    updateStudent: (state, action) => {
      const { id, name, house, year } = action.payload;
      const student = state.find((s) => s.id === id);
      if (student) {
        student.name = name;
        student.house = house;
        student.year = year;
      }
    },
  },
});

export const {
  addStudent,
  deleteStudent,
  awardPoints,
  removePoints,
  updateStudent,
} = studentsSlice.actions;

export default studentsSlice.reducer;