import { useNavigate } from "react-router-dom";
import useUserContext from "../context/useUserContext";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Menu,
    MenuItem,
    Avatar,
    IconButton,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PeopleIcon from '@mui/icons-material/People';
import { useState } from 'react';

const Navbar = () => {
    const { state, logoutUser } = useUserContext();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        handleMenuClose();
        logoutUser();
        navigate("/login");
    };

    if (!state.user) {
        return null;
    }

    const getRoleLabel = (role: string) => {
        const roleMap: { [key: string]: string } = {
            admin: 'מנהל',
            agent: 'סוכן',
            customer: 'לקוח',
        };
        return roleMap[role] || role;
    };

    const getAvatarColor = (role: string) => {
        const colorMap: { [key: string]: string } = {
            admin: '#d32f2f',
            agent: '#1976d2',
            customer: '#388e3c',
        };
        return colorMap[role] || '#666';
    };

    return (
        <AppBar position="sticky" sx={{ backgroundColor: '#1a237e' }}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ReceiptIcon sx={{ fontSize: 32 }} />
                    <Typography
                        variant="h5"
                        component="div"
                        sx={{ fontWeight: 'bold', cursor: 'pointer' }}
                        onClick={() => navigate('/dashboard')}
                    >
                        Helpdesk
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                        color="inherit"
                        startIcon={<DashboardIcon />}
                        onClick={() => navigate('/dashboard')}
                    >
                        דשבורד
                    </Button>
                    <Button
                        color="inherit"
                        startIcon={<ReceiptIcon />}
                        onClick={() => navigate('/tickets')}
                    >
                        טיקטים
                    </Button>
                    {state.user.role === 'admin' && (
                        <Button
                            color="inherit"
                            startIcon={<PeopleIcon />}
                            onClick={() => navigate('/admin/users')}
                        >
                            משתמשים
                        </Button>
                    )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton
                        color="inherit"
                        onClick={handleLogout}
                        sx={{ display: { xs: 'none', sm: 'block' } }}
                        title="התנתק"
                    >
                        <LogoutIcon />
                    </IconButton>
                    <IconButton
                        onClick={handleMenuOpen}
                        sx={{ p: 0 }}
                    >
                        <Avatar
                            sx={{
                                backgroundColor: getAvatarColor(state.user.role),
                                cursor: 'pointer',
                            }}
                        >
                            {state.user.name.charAt(0)}
                        </Avatar>
                    </IconButton>
                    <Box sx={{ display: { xs: 'none', sm: 'flex' }, flexDirection: 'column' }}>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            {state.user.name}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.7 }}>
                            {getRoleLabel(state.user.role)}
                        </Typography>
                    </Box>
                </Box>

                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                >
                    <MenuItem disabled>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            {state.user.name}
                        </Typography>
                    </MenuItem>
                    <MenuItem divider>
                        <Typography variant="caption">{getRoleLabel(state.user.role)}</Typography>
                    </MenuItem>
                    <MenuItem onClick={handleLogout}>
                        <LogoutIcon sx={{ mr: 1 }} />
                        התנתק
                    </MenuItem>
                </Menu>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;