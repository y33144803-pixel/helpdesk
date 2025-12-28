import axios from "axios";
import type { CommentCreate } from "../types/comment";

const CreateCommentServer = async (id: number, comment: CommentCreate) => {
    await axios.post(`http://localhost:4000/tickets/${id}/comments`, comment, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
};

export default CreateCommentServer;