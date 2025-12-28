import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useTicketContext from "../context/useTicketContext";
import useUserContext from "../context/useUserContext";
import useCommentsContext from "../context/useCommentsContext";
import Comments from "../components/comments";
import CreateComment from "../components/createComment";
import UpdateTicketForm from "../components/UpdateTicketForm";
import {
    Container,
    Paper,
    Box,
    Typography,
    CircularProgress,
    Alert,
    Chip,
    Button,
    Divider,
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';

const TicketId = () => {
    const { state: ticketState, fetchTicketById } = useTicketContext();
    const { state: userState } = useUserContext();
    const { state: commentsState, fetchComments } = useCommentsContext();
    const { selectedTicket, loading, error } = ticketState;
    const { user } = userState;
    const { id } = useParams<{ id: string }>();
    const [showCreateComment, setShowCreateComment] = useState(false);

    const canUpdate = user?.role === 'admin' || user?.role === 'agent';

    useEffect(() => {
        if (id) {
            fetchTicketById(id);
            fetchComments(Number(id));
        }
    }, [id, fetchTicketById, fetchComments]);

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                <CircularProgress />
            </Container>
        );
    }

    if (error || !selectedTicket) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Alert severity="error">
                    {error || "הטיקט לא נמצא"}
                </Alert>
            </Container>
        );
    }

    const getStatusColor = (status: string | null | undefined): 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' => {
        if (!status) return 'default';
        const colorMap: { [key: string]: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' } = {
            'open': 'info',
            'in_progress': 'primary',
            'closed': 'success',
            'pending': 'warning',
            'resolved': 'success',
        };
        return colorMap[status] || 'default';
    };

    const getPriorityColor = (priority: string | null | undefined): 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' => {
        if (!priority) return 'default';
        const colorMap: { [key: string]: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' } = {
            'low': 'info',
            'medium': 'warning',
            'high': 'error',
            'urgent': 'error',
        };
        return colorMap[priority] || 'default';
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Paper sx={{ p: 3, mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <AssignmentIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                    <Box>
                        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                            {selectedTicket.subject}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                            טיקט #{selectedTicket.id}
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 3 }}>
                    <Box>
                        <Typography variant="subtitle2" color="textSecondary">תיאור</Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>
                            {selectedTicket.description}
                        </Typography>
                    </Box>
                    <Box>
                        <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 1 }}>סטטוס וסיווג</Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            <Chip
                                label={selectedTicket.status_name || ''}
                                color={getStatusColor(selectedTicket.status_name)}
                                variant="outlined"
                            />
                            <Chip
                                label={selectedTicket.priority_name || ''}
                                color={getPriorityColor(selectedTicket.priority_name)}
                                variant="outlined"
                            />
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
                    <Box>
                        <Typography variant="subtitle2" color="textSecondary">תאריך יצירה</Typography>
                        <Typography variant="body2">
                            {new Date(selectedTicket.created_at).toLocaleString('he-IL')}
                        </Typography>
                    </Box>
                </Box>

                {canUpdate && (
                    <>
                        <Divider sx={{ my: 3 }} />
                        <UpdateTicketForm ticketId={selectedTicket.id} />
                    </>
                )}
            </Paper>

            <Paper sx={{ p: 3 }}>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
                    תגובות
                </Typography>
                <Comments comments={commentsState.byTicketId[selectedTicket.id] || []} />

                <Divider sx={{ my: 2 }} />

                {/* {user?.role !== 'admin' && (
                    <>
                        <Button
                            variant="outlined"
                            onClick={() => setShowCreateComment(!showCreateComment)}
                            sx={{ mb: 2 }}
                        >
                            {showCreateComment ? "ביטול" : "הוסף תגובה"}
                        </Button>
                        {showCreateComment && <CreateComment ticketId={selectedTicket.id}/>}
                    </>
                )} */}
                {user?.role !== 'admin' && (
    <Box>
        <Button
            variant="outlined"
            onClick={() => setShowCreateComment(!showCreateComment)}
            sx={{ mb: 2 }}
        >
            {showCreateComment ? "ביטול" : "הוסף תגובה"}
        </Button>
        {showCreateComment && (
            <Box key={`comment-form-${selectedTicket.id}`}>
                <CreateComment ticketId={selectedTicket.id} />
            </Box>
        )}
    </Box>
)}
            </Paper>
        </Container>
    );
};
export default TicketId;