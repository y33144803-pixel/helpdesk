import axios from "axios";
import type { User } from "../types/user";

const Auth_meServer = async (): Promise<User> => {

    
    const res = await axios.get("http://localhost:4000/auth/me",  {headers: {Authorization: `Bearer ${localStorage.getItem("token")}`},});
    return res.data;
}


export default Auth_meServer;
