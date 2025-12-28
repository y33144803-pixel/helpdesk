import React, { useCallback, useMemo } from "react";
import axios, { AxiosError } from "axios";
import {
  CommentsContext,
  commentsReducer,
  initialState,
} from "./commentsContext";
import type { Comment } from "../types/comment.tsx";


interface CommentsProviderProps {
  children: React.ReactNode;
}

const CommentsProvider: React.FC<CommentsProviderProps> = ({ children }) => {
  const [state, dispatch] = React.useReducer(commentsReducer, initialState);

  const fetchComments = useCallback(
    async (ticketId: number): Promise<void> => {
      dispatch({ type: "FETCH_START" });

      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("אין token - יש להתחבר");
        }

        const response = await axios.get<Comment[]>(
          `http://localhost:4000/tickets/${ticketId}/comments`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        dispatch({
          type: "FETCH_SUCCESS",
          payload: { ticketId, comments: response.data },
        });
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;
        const message =
          axiosError.response?.data?.message || "שגיאה בטעינת התגובות";
        dispatch({ type: "FETCH_ERROR", payload: message });
      }
    },
    []
  );

  const addComment = useCallback(
    async (ticketId: number, content: string): Promise<void> => {
      dispatch({ type: "ADD_START" });

      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("אין token - יש להתחבר");
        }

        const response = await axios.post<Comment>(
          `http://localhost:4000/tickets/${ticketId}/comments`,
          { content },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        dispatch({
          type: "ADD_SUCCESS",
          payload: { ticketId, comment: response.data },
        });
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;
        const message =
          axiosError.response?.data?.message || "שגיאה בהוספת התגובה";
        dispatch({ type: "ADD_ERROR", payload: message });
      }
    },
    []
  );

  const clearError = useCallback((): void => {
    dispatch({ type: "CLEAR_ERROR" });
  }, []);

  const value = useMemo(() => ({
    state,
    dispatch,
    fetchComments,
    addComment,
    clearError,
  }), [state, fetchComments, addComment, clearError]);

  return (
    <CommentsContext.Provider value={value}>
      {children}
    </CommentsContext.Provider>
  );
};

export default CommentsProvider;