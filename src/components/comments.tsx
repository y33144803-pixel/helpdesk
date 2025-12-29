import type { Comment as CommentsType } from "../types/comment.tsx";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Box,
    Avatar,
} from '@mui/material';
import CommentIcon from '@mui/icons-material/Comment';

interface CommentsProps {
    comments: CommentsType[];
}

const Comments = ({ comments }: CommentsProps) => {
    comments = Array.isArray(comments) ? comments : [];
    if (comments.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 3 }}>
                <CommentIcon sx={{ fontSize: 48, color: 'textSecondary', mb: 1 }} />
                <Typography color="textSecondary">
                    אין תגובות לטיקט זה
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableRow>
                        <TableCell align="right">מחבר</TableCell>
                        <TableCell align="right">תגובה</TableCell>
                        <TableCell align="right">תאריך</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {comments.map((comment) => (
                        <TableRow key={comment.id} hover>
                            <TableCell align="right">
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Avatar
                                        sx={{ width: 32, height: 32, backgroundColor: '#1976d2' }}
                                    >
                                        {comment.author_name.charAt(0)}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                            {comment.author_name}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            {comment.author_email}
                                        </Typography>
                                    </Box>
                                </Box>
                            </TableCell>
                            <TableCell align="right">
                                <Typography variant="body2">
                                    {comment.content}
                                </Typography>
                            </TableCell>
                            <TableCell align="right">
                                <Typography variant="caption" color="textSecondary">
                                    {new Date(comment.created_at).toLocaleString('he-IL')}
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
export default Comments;