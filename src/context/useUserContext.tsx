import { useContext } from "react";
import { UserContext } from "./userContext";
import type { UserContextType } from "./userContext";

const useUserContext = (): UserContextType => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUserContext must be used within a UserProvider");
    }
    return context;
};

export default useUserContext;