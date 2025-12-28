// import axios from "axios";
// import type { Status } from "../types/status";

// const StatusServer = async (): Promise<Status[]> => {
//     try {
//         const statuses = await axios.get(`http://localhost:4000/statuses/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
//         return statuses.data;
//     } catch (error) {
//         if (axios.isAxiosError(error) && error.response?.status === 404) {
//             throw new Error("status not found");
//         }
//         throw error;
//     }
  

// }
// export default StatusServer;

