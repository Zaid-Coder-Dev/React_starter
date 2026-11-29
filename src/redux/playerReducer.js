import { initialPlayers } from "./data";

const initialState = { players: initialPlayers };

export default function playerReducer(state = initialState, action) {
    switch (action.type) {
        case "ADD_PLAYER":
            return { ...state, players: [...state.players, { ...action.payload, id: Date.now() }] };
        case "UPDATE_PLAYER":
            return { ...state, players: state.players.map(p => p.id === action.payload.id ? action.payload : p) };
        case "DELETE_PLAYER":
            return { ...state, players: state.players.filter(p => p.id !== action.payload) };
        case "DELETE_CLUB":
            return { ...state, players: state.players.filter(p => p.clubId !== action.payload) };
        default:
            return state;
    }
}
