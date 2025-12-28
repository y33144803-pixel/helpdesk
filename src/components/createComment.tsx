import { useState, type FormEvent } from "react";
// import { useParams } from "react-router-dom";
// import useCommentsContext from "../context/useCommentsContext";
import useUserContext from "../context/useUserContext";
// import type { CommentCreate } from "../types/comment";
import {
    Box,
    TextField,
    Button,
    // CircularProgress,
    Alert,
} from '@mui/material';
import Swal from 'sweetalert2';
// import CreateCommentServer from "../server/createCommentServer";
import useCommentsContext from "../context/useCommentsContext";
// import CommentsServer from "../server/commentsServer";

interface CreateCommentProps {
    ticketId: number
}

const CreateComment = ({ticketId}:CreateCommentProps) => {
    // const { id: ticketId } = useParams<{ id: string }>();
    const { state: userState } = useUserContext();
    // const ticketNum = ticketId ? parseInt(ticketId) : 0;
    const [content, setContent] = useState<string>("");
    const [loading, setLoading] = useState(false);

    const { addComment } = useCommentsContext();

    if (userState.user?.role === 'admin') {
        return (
            <Alert severity="info" sx={{ mt: 2 }}>
                מנהלים אינם יכולים ליצור תגובות
            </Alert>
        );
    }

    const send = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!ticketId) {
            Swal.fire({
                icon: 'error',
                title: 'שגיאה',
                text: 'Invalid ticket ID',
            });
            return;
        }
        if (!content.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'שדה ריק',
                text: 'אנא כתוב תגובה',
            });
            return;
        }
        try {
            setLoading(true);
            // const comment: CommentCreate={content}
            await addComment(ticketId, content);
            setContent("");
            // await CommentsServer(ticketId)
            Swal.fire({
                icon: 'success',
                title: 'בוצע בהצלחה',
                text: 'התגובה נוצרה בהצלחה',
            });
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'שגיאה',
                text: 'יצירת תגובה נכשלה, נסה שנית',
            });
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            component="form"
            onSubmit={send}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                p: 2,
                border: '1px solid #ddd',
                borderRadius: 1,
                backgroundColor: '#f9f9f9',
                mt: 2,
            }}
        >
            <h4 style={{ marginTop: 0 }}>הוסף תגובה</h4>
            <TextField
                id="content"
                label="תוכן התגובה"
                multiline
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="כתוב את התגובה שלך כאן..."
                InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
            />
            <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
            >
                {/* {loading ? <CircularProgress size={24} /> : 'שלח'} */}
                {loading ? 'טוען...' : 'שלח'}
            </Button>
        </Box>
    );
};

export default CreateComment;









