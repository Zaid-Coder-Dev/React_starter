import { legacy_createStore as createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import leagueReducer from "./leagueReducer";
import clubReducer from "./clubReducer";
import playerReducer from "./playerReducer";
import matchReducer from "./matchReducer";
import authReducer from "./authReducer";
import loggerMiddleware from "./loggerMiddleware";

const rootReducer = combineReducers({
    leagues: leagueReducer,
    clubs: clubReducer,
    players: playerReducer,
    matchs: matchReducer,
    auth: authReducer
});

const store = createStore(rootReducer, applyMiddleware(thunk, loggerMiddleware));

export default store;
