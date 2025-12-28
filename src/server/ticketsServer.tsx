import axios from "axios";
import type { Ticket } from "../types/ticket";

const TicketsServer = async ():  Promise < Ticket[] > =>{
    const tickets = await axios.get("http://localhost:4000/tickets", { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }, });
    return tickets.data;
  
}
export default TicketsServer;

