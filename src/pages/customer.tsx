import { useNavigate } from "react-router-dom";
import useUserContext from "../context/useUserContext";
import {
    Container,
    Paper,
    Box,
    Card,
    CardContent,
    Typography,
} from '@mui/material';
import ReceiptIcon from '@mui/icons-material/Receipt';
import AddIcon from '@mui/icons-material/Add';

const Customer = () => {
    const { state } = useUserContext();
    const navigate = useNavigate();

    const dashboardItems = [
        {
            title: 'הטיקטים שלי',
            description: 'צפה בכל הטיקטים שהוצאת',
            icon: ReceiptIcon,
            action: () => navigate('/tickets'),
        },
        {
            title: 'טיקט חדש',
            description: 'פתח טיקט חדש',
            icon: AddIcon,
            action: () => navigate('/tickets/new'),
        },
    ];

    return (
        <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', py: 4 }}>
            <Container maxWidth="lg">
                <Paper sx={{ p: 4, mb: 3, backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#333' }}>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, color: '#667eea' }}>
                        ברוכים הבאים, {state.user?.name}! 👋
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#666' }}>
                        אתה נמצא בדשבורד הלקוח של מערכת Helpdesk
                    </Typography>
                </Paper>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                    {dashboardItems.map((item, index) => (
                        <Box key={index}>
                            <Card
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        boxShadow: 3,
                                        transform: 'translateY(-4px)',
                                    },
                                }}
                                onClick={item.action}
                            >
                                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                                    <item.icon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                                        {item.title}
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        {item.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};
export default Customer;