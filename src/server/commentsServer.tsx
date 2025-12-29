// import axios from "axios";
// import type { Comment } from "../types/comment";

// const CommentsServer = async (id: number): Promise<Comment[]> => {
//     try {
//         const comment = await axios.get(`http://localhost:4000/tickets/${id}/comments`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
//         return comment.data;
//     } catch (error) {
//         if (axios.isAxiosError(error) && error.response?.status === 404) {
//             throw new Error("Comments not found");
//         }
//         throw error;
//     }


// }
// export default CommentsServer;

