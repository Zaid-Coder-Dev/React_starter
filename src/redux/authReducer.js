import { initialUsers } from "./data";

const initialState = { isAuthenticated: false, user: null, users: initialUsers };

export default function authReducer(state = initialState, action) {
    switch (action.type) {
        case "REGISTER_USER":
            return { ...state, users: [...state.users, action.payload] };
        case "LOGIN_USER":
            return { ...state, isAuthenticated: true, user: action.payload };
        case "LOGOUT_USER":
            return { ...state, isAuthenticated: false, user: null };
        default:
            return state;
    }
}
