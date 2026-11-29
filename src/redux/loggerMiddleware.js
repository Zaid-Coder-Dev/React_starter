const loggerMiddleware = store => next => action => {
    if (!store.getState().auth.isAuthenticated && !["LOGIN_USER", "REGISTER_USER", "LOAD_LEAGUES"].includes(action.type)) {
        window.location.href = "/login";
        return;
    }
    console.log("Action :", action.type);
    const result = next(action);
    console.log("Nouvel état :", store.getState());
    return result;
};

export default loggerMiddleware;
