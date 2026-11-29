import { initialMatchs } from "./data";

const initialState = { matchs: initialMatchs };

export default function matchReducer(state = initialState, action) {
    switch (action.type) {
        case "ADD_MATCH":
            return { ...state, matchs: [...state.matchs, { ...action.payload, id: Date.now() }] };
        case "UPDATE_MATCH":
            return { ...state, matchs: state.matchs.map(m => m.id === action.payload.id ? action.payload : m) };
        case "DELETE_MATCH":
            return { ...state, matchs: state.matchs.filter(m => m.id !== action.payload) };
        case "DELETE_CLUB":
            return { ...state, matchs: state.matchs.filter(m => m.homeClubId !== action.payload && m.awayClubId !== action.payload) };
        case "DELETE_PLAYER":
            return {
                ...state,
                matchs: state.matchs.map(m => ({
                    ...m,
                    homeScorers: m.homeScorers.filter(id => id !== action.payload),
                    awayScorers: m.awayScorers.filter(id => id !== action.payload)
                }))
            };
        default:
            return state;
    }
}
