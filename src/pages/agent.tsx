import { useNavigate } from "react-router-dom";
import useUserContext from "../context/useUserContext";
import {
    Container,
    Box,
    Card,
    CardContent,
    Typography,
    Paper,
} from '@mui/material';
import ReceiptIcon from '@mui/icons-material/Receipt';
// import AssignmentIcon from '@mui/icons-material/Assignment';

const Agent = () => {
    const { state } = useUserContext();
    const navigate = useNavigate();

    const dashboardItems = [
        {
            title: 'הטיקטים שלי',
            description: 'ניהול הטיקטים שהוקצו אליך',
            icon: ReceiptIcon,
            action: () => navigate('/tickets'),
        },
        // {
        //     title: 'עדכן טיקט',
        //     description: 'שנה את הסטטוס או הוסף תגובות',
        //     icon: AssignmentIcon,
        //     action: () => navigate('/tickets'),
        // },
    ];

    return (
        <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', py: 4 }}>
            <Container maxWidth="lg">
                <Paper sx={{ p: 4, mb: 3, backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#333' }}>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, color: '#f5576c' }}>
                        ברוכים הבאים, {state.user?.name}! 👋
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#666' }}>
                        אתה נמצא בדשבורד הסוכן של מערכת Helpdesk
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

export default Agent;