 import React, { useCallback, useMemo } from "react";
import { TicketContext, ticketsReducer, initialState } from "./ticketContext";
import type { Ticket, TicketCreate } from "../types/ticket";
import TicketsServer from "../server/ticketsServer";
import TicketIdServer from "../server/ticketIdServer";
import CreateTicketServer from "../server/createTicketServer";
import updateTicketServer from "../server/updateTicketServer";

const TicketProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = React.useReducer(ticketsReducer, initialState);

    const fetchTickets = useCallback(async () => {
        dispatch({ type: "FETCH_TICKETS_START" });
        try {
            const tickets = await TicketsServer();
            dispatch({ type: "FETCH_TICKETS_SUCCESS", payload: tickets });
        } catch {
            dispatch({ type: "FETCH_TICKETS_FAILURE", payload: "Failed to fetch tickets" });
        }
    }, []);

    const fetchTicketById = useCallback(async (id: string) => {
        dispatch({ type: "FETCH_TICKET_START" });
        try {
            const ticket = await TicketIdServer(Number(id));
            dispatch({ type: "FETCH_TICKET_SUCCESS", payload: ticket });
        } catch  {
            dispatch({ type: "FETCH_TICKET_FAILURE", payload: `Failed to fetch ticket ${id}` });
        }
    }, []);

    const createTicket = useCallback(async (ticketData: TicketCreate) => {
        dispatch({ type: "CREATE_TICKET_START" });
        try {
            const newTicket = await CreateTicketServer(ticketData);
            dispatch({ type: "CREATE_TICKET_SUCCESS", payload: newTicket });
        } catch  {
            dispatch({ type: "CREATE_TICKET_FAILURE", payload: "Failed to create ticket" });
        }
    }, []);

    const updateTicket = useCallback(async (id: string, updateData: Partial<Ticket>) => {
        dispatch({ type: "UPDATE_TICKET_START" });
        try {
            const updatedTicket = await updateTicketServer(Number(id), updateData);
            dispatch({ type: "UPDATE_TICKET_SUCCESS", payload: updatedTicket });
        } catch {
            dispatch({ type: "UPDATE_TICKET_FAILURE", payload: `Failed to update ticket ${id}` });
        }
    }, []);

    const value = useMemo(() => ({ state, dispatch, fetchTickets, fetchTicketById, createTicket, updateTicket }), [state, fetchTickets, fetchTicketById, createTicket, updateTicket]);

    return (
        <TicketContext.Provider value={value}>
            {children}
        </TicketContext.Provider>
    );
};

export default TicketProvider;