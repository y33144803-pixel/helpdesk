import axios from "axios";
import type { Ticket, TicketCreate } from "../types/ticket";

const CreateTicketServer = async (ticket: TicketCreate): Promise<Ticket> => {
    const res = await axios.post("http://localhost:4000/tickets", ticket, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
    return res.data;
};

export default CreateTicketServer;