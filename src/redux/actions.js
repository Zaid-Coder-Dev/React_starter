export const addLeague = league => ({ type: "ADD_LEAGUE", payload: league });
export const updateLeague = league => ({ type: "UPDATE_LEAGUE", payload: league });
export const deleteLeague = id => (dispatch, getState) => {
    getState().clubs.clubs.filter(c => c.leagueId === id).forEach(c => dispatch(deleteClub(c.id)));
    dispatch({ type: "DELETE_LEAGUE", payload: id });
};

export const addClub = club => ({ type: "ADD_CLUB", payload: club });
export const updateClub = club => ({ type: "UPDATE_CLUB", payload: club });
export const deleteClub = id => ({ type: "DELETE_CLUB", payload: id });

export const addPlayer = player => ({ type: "ADD_PLAYER", payload: player });
export const updatePlayer = player => ({ type: "UPDATE_PLAYER", payload: player });
export const deletePlayer = id => ({ type: "DELETE_PLAYER", payload: id });

export const addMatch = match => ({ type: "ADD_MATCH", payload: match });
export const updateMatch = match => ({ type: "UPDATE_MATCH", payload: match });
export const deleteMatch = id => ({ type: "DELETE_MATCH", payload: id });

export const registerUser = user => ({ type: "REGISTER_USER", payload: user });
export const loginUser = user => ({ type: "LOGIN_USER", payload: user });
export const logoutUser = () => ({ type: "LOGOUT_USER" });

export const loadLeagues = () => async dispatch => {
    try {
        const response = await fetch("https://worldcup26.ir/get/soccer/leagues");
        const data = await response.json();
        const leagues = data
            .map(l => ({ name: l.name, country: l.country, season: l.season, year: 2026, status: "active" }))
            .filter(l => typeof l.name === "string" && typeof l.country === "string" && typeof l.season === "string");
        dispatch({ type: "LOAD_LEAGUES", payload: leagues });
    } catch (error) {
        console.log("API indisponible");
    }
};
