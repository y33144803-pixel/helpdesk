import axios from "axios";
import type { Ticket } from "../types/ticket";

const updateTicketServer = async (id: number, updateData: Partial<Ticket>): Promise<Ticket> => {
    const token = localStorage.getItem("token");
    if (!token) {
        throw new Error("Authentication token not found.");
    }

    const response = await axios.patch<Ticket>(
        `http://localhost:4000/tickets/${id}`,
        updateData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

export default updateTicketServer;
