import React from "react";
import type { User } from "../types/user";

export interface UserState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export type UserAction =
  | { type: "FETCH_USER_START" }
  | { type: "FETCH_USER_SUCCESS"; payload: User }
  | { type: "FETCH_USER_FAILURE"; payload: string }
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS"; payload: { user: User; token: string } }
  | { type: "LOGIN_FAILURE"; payload: string }
  | { type: "LOGOUT" };

export const initialState: UserState = {
  user: null,
  token: localStorage.getItem("token"),
  loading: true, 
  error: null,
};

export const userReducer = (state: UserState, action: UserAction): UserState => {
  switch (action.type) {
    case "FETCH_USER_START":
    case "LOGIN_START": 
      return { ...state, loading: true, error: null };

    case "LOGIN_SUCCESS":
      localStorage.setItem("token", action.payload.token);
      return { ...state, loading: false, user: action.payload.user, token: action.payload.token, error: null };

    case "FETCH_USER_SUCCESS":
      return { ...state, loading: false, user: action.payload, error: null };

    case "FETCH_USER_FAILURE":
      localStorage.removeItem("token");
      return { ...state, loading: false, error: action.payload, user: null, token: null };

    case "LOGIN_FAILURE":
      return { ...state, loading: false, error: action.payload, user: null, token: null };

    case "LOGOUT":
      localStorage.removeItem("token");
      return { ...state, user: null, token: null, loading: false, error: null };

    default:
      return state;
  }
};

export interface UserContextType {
  state: UserState;
  dispatch: React.Dispatch<UserAction>;
  loginUser: (email: string, password: string) => Promise<void>;
  logoutUser: () => void;
}

export const UserContext = React.createContext<UserContextType | undefined>(undefined);