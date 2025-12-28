import axios from "axios";
import type { Ticket } from "../types/ticket";

const TicketIdServer = async (id: number): Promise<Ticket> => {
    try {
        const ticket = await axios.get(`http://localhost:4000/tickets/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
        return ticket.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            throw new Error("Ticket not found");
        }
        throw error;
    }
  

}
export default TicketIdServer;

