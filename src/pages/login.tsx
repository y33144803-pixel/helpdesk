import { useState, type FormEvent, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useUserContext from "../context/useUserContext";
import {
    Container,
    Paper,
    TextField,
    Button,
    Box,
    Typography,
    CircularProgress,
    Alert,
    Link as MuiLink,
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';

const Login = () => {
    const { loginUser, state } = useUserContext();
    const { user, loading, error } = state;
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const nav = useNavigate();

    useEffect(() => {
        if (user) {
            nav("/dashboard");
        }
    }, [user, nav]);

    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await loginUser(email, password);
        } catch (err) {
            console.error("Login failed:", err);
        }
    };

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
                        <LoginIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                            Helpdesk
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                            התחבר למערכת ניהול הטיקטים
                        </Typography>
                    </Box>

                    <form onSubmit={handleLogin}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {error && <Alert severity="error">{error}</Alert>}

                            <TextField
                                id="email"
                                type="email"
                                label="אימייל"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                fullWidth
                                autoFocus
                                InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
                                dir="rtl"
                            />
                            <TextField
                                id="password"
                                type="password"
                                label="סיסמה"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                fullWidth
                                InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
                                dir="rtl"
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                size="large"
                                startIcon={loading ? <CircularProgress size={24} /> : <LoginIcon />}
                            >
                                {loading ? "מתחבר..." : "התחבר"}
                            </Button>
                        </Box>
                    </form>

                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="textSecondary">
                            אין לך חשבון?{' '}
                            <MuiLink
                                component="button"
                                variant="body2"
                                onClick={() => nav("/register")}
                                sx={{ cursor: 'pointer' }}
                            >
                                הירשם כאן
                            </MuiLink>
                        </Typography>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default Login;











