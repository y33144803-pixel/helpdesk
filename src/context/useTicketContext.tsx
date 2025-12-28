import { useContext } from "react";
import { TicketContext } from "./ticketContext.tsx";
import type { TicketContextType } from "./ticketContext";


const useTicketContext = (): TicketContextType => {
  const context = useContext(TicketContext);
    if (!context) {
    throw new Error("useTicketContext must be used within a TicketProvider");
  }
    return context;
};

export default useTicketContext;