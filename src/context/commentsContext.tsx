import React from "react";
import type { Comment } from "../types/comment.tsx";




export interface CommentsState {
  byTicketId: Record<number, Comment[]>;
  loading: boolean;
  error: string | null;
}

export interface CommentsContextType {
  state: CommentsState;
  dispatch: React.Dispatch<CommentsAction>;
  fetchComments: (ticketId: number) => Promise<void>;
  addComment: (ticketId: number, content: string) => Promise<void>;
  clearError: () => void;
}

export type CommentsAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: { ticketId: number; comments: Comment[] } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'ADD_START' }
  | { type: 'ADD_SUCCESS'; payload: { ticketId: number; comment: Comment } }
  | { type: 'ADD_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' };


export const initialState: CommentsState = {
  byTicketId: {},
  loading: false,
  error: null,
};

export const commentsReducer = (
  state: CommentsState,
  action: CommentsAction
): CommentsState => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };

    case 'FETCH_SUCCESS':
      return {
        ...state,
        loading: false,
        byTicketId: {
          ...state.byTicketId,
          [action.payload.ticketId]: action.payload.comments,
        },
      };

    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };

    case 'ADD_START':
      return { ...state, loading: true, error: null };

    case 'ADD_SUCCESS': {
      const { ticketId, comment } = action.payload;
      return {
        ...state,
        loading: false,
        byTicketId: {
          ...state.byTicketId,
          [ticketId]: [...(state.byTicketId[ticketId] || []), comment],
        },
      };
    }

    case 'ADD_ERROR':
      return { ...state, loading: false, error: action.payload };

    case 'CLEAR_ERROR':
      return { ...state, error: null };

    default:
      return state;
  }
};



export const CommentsContext = React.createContext<CommentsContextType | undefined>(undefined);