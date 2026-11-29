import { initialLeagues } from "./data";

const initialState = { leagues: initialLeagues };

export default function leagueReducer(state = initialState, action) {
    switch (action.type) {
        case "LOAD_LEAGUES":
            return {
                ...state,
                leagues: [
                    ...state.leagues,
                    ...action.payload
                        .filter(l => !state.leagues.some(x => x.name === l.name))
                        .map((l, i) => ({ ...l, id: Date.now() + i }))
                ]
            };
        case "ADD_LEAGUE":
            return { ...state, leagues: [...state.leagues, { ...action.payload, id: Date.now() }] };
        case "UPDATE_LEAGUE":
            return { ...state, leagues: state.leagues.map(l => l.id === action.payload.id ? action.payload : l) };
        case "DELETE_LEAGUE":
            return { ...state, leagues: state.leagues.filter(l => l.id !== action.payload) };
        default:
            return state;
    }
}
