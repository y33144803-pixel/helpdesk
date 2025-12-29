import axios from "axios";
import type { User } from "../../../helpdesk-api/src/models/user.ts";

const RegisterServer = async (name: string, email: string, password: string): Promise<User> => {
    const res = await axios.post("http://localhost:4000/auth/register", { name, email, password });
    return res.data;
};

export default RegisterServer;