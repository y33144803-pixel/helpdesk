import { Navigate } from "react-router-dom";

const LogOut = () => {
    localStorage.removeItem("token");
            return <Navigate to="/login" replace />;

}
export default LogOut;