import useUserContext from "../context/useUserContext.tsx";
import Customer from "./customer.tsx";
import Admin from "./admin.tsx";
import Agent from "./agent.tsx";
import { Navigate } from "react-router-dom";

const Dashboard = () => {
    const { state } = useUserContext();
    const { user } = state;

    switch (user?.role) {
        case "admin":
            return <Admin />;
        case "agent":
            return <Agent />;
        case "customer":
            return <Customer />;
        default:
            return <Navigate to="/login" replace />;
    }
}

export default Dashboard;