import axios from "axios";
import type { User } from "../types/user";

interface LoginResponse {
  token: string;
  user: User;
}

const LoginServer = async (email: string, password: string): Promise<LoginResponse> => {
  const res = await axios.post<LoginResponse>("http://localhost:4000/auth/login", { email, password });
  return res.data;
};

export default LoginServer;