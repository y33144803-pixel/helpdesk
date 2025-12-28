import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import useTicketContext from "../context/useTicketContext";
import {
    Container,
    Paper,
    TextField,
    Button,
    Box,
    Typography,
    CircularProgress,
    Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Swal from 'sweetalert2';

const CreateTicket = () => {
    const { createTicket, state } = useTicketContext();
    const { loading, error } = state;
    const [subject, setSubject] = useState("");
    const [description, setDescription] = useState("");
    const nav = useNavigate();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!subject.trim() || !description.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'שדות חסרים',
                text: 'אנא מלא את כל השדות הנדרשים',
            });
            return;
        }

        try {
            await createTicket({ subject, description });
            Swal.fire({
                icon: 'success',
                title: 'בוצע בהצלחה',
                text: 'הטיקט נוצר בהצלחה!',
            });
            nav("/tickets");
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'שגיאה',
                text: 'Failed to create ticket',
            });
            console.error("Failed to create ticket:", err);
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <AddIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                    <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                        טיקט חדש
                    </Typography>
                </Box>

                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                <form onSubmit={handleSubmit}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            id="subject"
                            label="כותרת"
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            required
                            fullWidth
                            // InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
                            dir="rtl"
                        />
                        <TextField
                            id="description"
                            label="תיאור"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            fullWidth
                            multiline
                            rows={6}
                            // InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
                            dir="rtl"
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            disabled={loading}
                            startIcon={loading ? <CircularProgress size={24} /> : <AddIcon />}
                        >
                            {loading ? "מוסר..." : "שלח טיקט"}
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Container>
    );
};

export default CreateTicket;











