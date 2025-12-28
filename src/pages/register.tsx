import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import RegisterServer from "../server/registerServer";
import {
    Container,
    Paper,
    TextField,
    Button,
    Box,
    Typography,
    CircularProgress,
    Link as MuiLink,
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import Swal from 'sweetalert2';

interface RegisterForm {
    value: string;
    type: string;
    label: string;
}

interface dataRegisterForm {
    name: RegisterForm,
    email: RegisterForm,
    password: RegisterForm
}

const Register = () => {
    const [RegisterForm, setRegisterForm] = useState<dataRegisterForm>({
        name: {
            value: "",
            type: "text",
            label: "שם מלא",
        },
        email: {
            value: "",
            type: "email",
            label: "אימייל",
        },
        password: {
            value: "",
            type: "password",
            label: "סיסמה",
        }
    });

    const [loading, setLoading] = useState(false);
    const nav = useNavigate();

    const send = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            setLoading(true);
            await RegisterServer(RegisterForm.name.value, RegisterForm.email.value, RegisterForm.password.value);
            Swal.fire({
                icon: 'success',
                title: 'בוצע בהצלחה',
                text: 'נרשמת בהצלחה! מעבר להתחברות...',
            });
            nav("/login");
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'שגיאה',
                text: 'הרשמה נכשלה, נסה שנית',
            });
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const updateLoginForm = (name: keyof dataRegisterForm, value: string) => {
        setRegisterForm((prev) => ({
            ...prev,
            [name]: { ...prev[name], value },
        }));
    };

    const arr = Object.entries(RegisterForm).map(([key, data]) => ({ key, data }));

    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '100vh',
                }}
            >
                <Paper
                    sx={{
                        p: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 3,
                        width: '100%',
                        boxShadow: 3,
                    }}
                >
                    <Box sx={{ textAlign: 'center' }}>
                        <PersonAddIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                            הירשם
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                            ליצירת חשבון חדש במערכת
                        </Typography>
                    </Box>

                    <form onSubmit={send}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {arr.map(({ key, data }) => (
                                <TextField
                                    key={key}
                                    id={key}
                                    label={data.label}
                                    type={data.type}
                                    value={data.value}
                                    onChange={(e) => updateLoginForm(key as keyof dataRegisterForm, e.target.value)}
                                    fullWidth
                                    required
                                    InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
                                    dir="rtl"
                                />
                            ))}

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                size="large"
                                disabled={loading}
                                startIcon={loading ? <CircularProgress size={24} /> : <PersonAddIcon />}
                            >
                                {loading ? "הרשמה..." : "הירשם"}
                            </Button>
                        </Box>
                    </form>

                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="textSecondary">
                            יש לך חשבון?{' '}
                            <MuiLink
                                component="button"
                                variant="body2"
                                onClick={() => nav("/login")}
                                sx={{ cursor: 'pointer' }}
                            >
                                התחבר כאן
                            </MuiLink>
                        </Typography>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default Register;











