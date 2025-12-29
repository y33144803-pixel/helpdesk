import React from "react";
import type { Ticket, TicketCreate } from "../types/ticket";




export interface TicketState {
  tickets: Ticket[];
  selectedTicket: Ticket | null;
  loading: boolean;
  error: string | null;
}

export type TicketAction =
  | { type: "FETCH_TICKETS_START" }
  | { type: "FETCH_TICKET_START" }
  | { type: "FETCH_TICKETS_SUCCESS"; payload: Ticket[] }
  | { type: "FETCH_TICKET_SUCCESS"; payload: Ticket }
  | { type: "FETCH_TICKETS_FAILURE"; payload: string }
  | { type: "FETCH_TICKET_FAILURE"; payload: string }
  | { type: "CREATE_TICKET_START" }
  | { type: "CREATE_TICKET_SUCCESS"; payload: Ticket }
  | { type: "CREATE_TICKET_FAILURE"; payload: string }
  | { type: "UPDATE_TICKET_START" }
  | { type: "UPDATE_TICKET_SUCCESS"; payload: Ticket }
  | { type: "UPDATE_TICKET_FAILURE"; payload: string }
  | { type: "DELETE_TICKET"; payload: number };

export const initialState: TicketState = {
  tickets: [],
  selectedTicket: null,
  loading: false,
  error: null
}

export const ticketsReducer = (state: TicketState, action: TicketAction): TicketState => {
  switch (action.type) {
    case "FETCH_TICKETS_START":
      return { ...state, loading: true, error: null };
    case "FETCH_TICKET_START":
      return { ...state, loading: true, error: null };
    case "FETCH_TICKETS_SUCCESS":
      return { ...state, loading: false, tickets: action.payload, error: null };
    case "FETCH_TICKET_SUCCESS":
      return { ...state, loading: false, selectedTicket: action.payload, error: null };
    case "FETCH_TICKETS_FAILURE":
      return { ...state, loading: false, error: action.payload };
    case "FETCH_TICKET_FAILURE":
      return { ...state, loading: false, error: action.payload };
    case "CREATE_TICKET_START":
      return { ...state, loading: true, error: null };
    case "CREATE_TICKET_SUCCESS":
      return { ...state, loading: false, tickets: [...state.tickets, action.payload], error: null };
    case "CREATE_TICKET_FAILURE":
      return { ...state, loading: false, error: action.payload };
    case "UPDATE_TICKET_START":
      return { ...state, loading: true, error: null };
    case "UPDATE_TICKET_SUCCESS":
      return { ...state, loading: false, tickets: state.tickets.map(ticket => ticket.id === action.payload.id ? action.payload : ticket), error: null };
    case "UPDATE_TICKET_FAILURE":
      return { ...state, loading: false, error: action.payload };
    case "DELETE_TICKET":
      return { ...state, loading: false, tickets: state.tickets.filter(ticket => ticket.id !== action.payload), error: null };
    default:
      return state;
  }
}

export interface TicketContextType {
  state: TicketState;
  dispatch: React.Dispatch<TicketAction>;
  fetchTickets: () => Promise<void>;
  fetchTicketById: (id: string) => Promise<void>;
  createTicket: (ticketData: TicketCreate) => Promise<void>;
  updateTicket: (id: string, updateData: Partial<Ticket>) => Promise<void>;
}

export const TicketContext = React.createContext<TicketContextType | undefined>(undefined);