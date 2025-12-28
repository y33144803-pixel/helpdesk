import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useTicketContext from "../context/useTicketContext";
import useUserContext from "../context/useUserContext";
import {
    Container,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    CircularProgress,
    Alert,
    Box,
    Typography,
    Chip,
} from '@mui/material';
import ReceiptIcon from '@mui/icons-material/Receipt';
import AddIcon from '@mui/icons-material/Add';

const Tickets = () => {
    const { state: ticketState, fetchTickets } = useTicketContext();
    const { state: userState } = useUserContext();
    const navigate = useNavigate();
    const { tickets, loading, error } = ticketState;
    const { user } = userState;

    const title = user?.role === 'admin'
        ? 'כל הטיקטים'
        : (user?.role === 'agent' ? 'הטיקטים שלי' : 'הטיקטים שלי');

    useEffect(() => {
        fetchTickets();
    }, [fetchTickets]);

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

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                <CircularProgress />
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <ReceiptIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                    <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                        {title}
                    </Typography>
                </Box>
                {user?.role === 'customer' && (
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/tickets/new')}
                    >
                        טיקט חדש
                    </Button>
                )}
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {tickets.length === 0 ? (
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                    <ReceiptIcon sx={{ fontSize: 64, color: 'textSecondary', mb: 2 }} />
                    <Typography color="textSecondary" variant="h6">
                        אין טיקטים זמינים
                    </Typography>
                </Paper>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableRow>
                                <TableCell align="right">ID</TableCell>
                                <TableCell align="right">כותרת</TableCell>
                                <TableCell align="right">סטטוס</TableCell>
     
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tickets.map((ticket) => (
                                <TableRow key={ticket.id} hover>
                                    <TableCell align="right">#{ticket.id}</TableCell>
                                    <TableCell align="right">{ticket.subject}</TableCell>
                                    <TableCell align="right">
                                        <Chip
                                            label={ticket.status_name || ''}
                                            color={getStatusColor(ticket.status_name)}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            onClick={() => navigate(`/tickets/${ticket.id}`)}
                                        >
                                            הצג
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Container>
    );
};
export default Tickets;