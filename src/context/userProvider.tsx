import React, { useReducer, useEffect, useCallback, useMemo } from "react";
import { UserContext, userReducer, initialState } from "./userContext";
import LoginServer from "../server/loginServer";
import Auth_meServer from "../server/auth_meServer";

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(userReducer, initialState);

    useEffect(() => {
        const loadUser = async () => {
            if (state.token) {
                try {
                    dispatch({ type: "FETCH_USER_START" });
                    const user = await Auth_meServer();
                    dispatch({ type: "FETCH_USER_SUCCESS", payload: user });
                } catch {
                    dispatch({ type: "FETCH_USER_FAILURE", payload: "Session expired" });
                }
            }
        };

        loadUser();
    }, [state.token]);

    const loginUser = useCallback(async (email: string, password: string) => {
        try {
            dispatch({ type: "LOGIN_START" });
            const { user, token } = await LoginServer(email, password);
            dispatch({ type: "LOGIN_SUCCESS", payload: { user, token } });
        } catch (error) {
            dispatch({ type: "LOGIN_FAILURE", payload: "Login failed" });
            throw error;
        }
    }, []);

    const logoutUser = useCallback(() => {
        dispatch({ type: "LOGOUT" });
    }, []);

    const value = useMemo(() => ({ state, dispatch, loginUser, logoutUser }), [state, loginUser, logoutUser]);

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};