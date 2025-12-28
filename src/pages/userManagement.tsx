import { useEffect, useState } from 'react';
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  CircularProgress,
  Alert,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import UsersServer from '../server/usersServer';
import createUserServer from '../server/createUserServer';
import Swal from 'sweetalert2';
import useUserContext from '../context/useUserContext';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/user';

const AdminUsers = () => {
  const { state } = useUserContext();
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'agent' as 'admin' | 'agent' | 'customer',
  });

  useEffect(() => {
    if (state.user?.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [state.user, navigate]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await UsersServer();
        setUsers(data);
      } catch  {
        setError('Failed to load users');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setNewUser({
      name: '',
      email: '',
      password: '',
      role: 'agent',
    });
  };

  const handleCreateUser = async () => {
    if (!newUser.name || !newUser.email || !newUser.password) {
      Swal.fire({
        icon: 'warning',
        title: 'שדות חסרים',
        text: 'אנא מלא את כל השדות הנדרשים',
      });
      return;
    }

    try {
      const createdUser = await createUserServer(newUser);
      setUsers([...users, createdUser]);
      handleCloseDialog();
      Swal.fire({
        icon: 'success',
        title: 'בוצע בהצלחה',
        text: `משתמש ${newUser.name} נוצר בהצלחה`,
      });
    } catch (error: unknown) {
      console.error('Error creating user:', error);
      Swal.fire({
        icon: 'error',
        title: 'שגיאה',
        text: 'Failed to create user',
      });
    }
  };

  const getRoleLabel = (role: string) => {
    const roleMap: { [key: string]: string } = {
      admin: 'מנהל',
      agent: 'סוכן',
      customer: 'לקוח',
    };
    return roleMap[role] || role;
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <>
      <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', py: 4 }}>
        <Container maxWidth="lg">
          <Paper sx={{ p: 4, mb: 3, backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                {/* <Button
                  variant="outlined"
                  onClick={() => navigate('/admin/dashboard')}
                  sx={{ color: '#f5576c', borderColor: '#f5576c' }}
                >
                  ← חזור
                </Button> */}
                <Typography variant="h4" component="h1" sx={{ color: '#f5576c', fontWeight: 'bold' }}>
                  ניהול משתמשים
                </Typography>
              </Box>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={handleOpenDialog}
              >
                הוסף משתמש
              </Button>
            </Box>
          </Paper>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          {users.length === 0 ? (
            <Paper sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="textSecondary">אין משתמשים בעדכון</Typography>
            </Paper>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableRow>
                    <TableCell align="right">שם</TableCell>
                    <TableCell align="right">אימייל</TableCell>
                    <TableCell align="right">תפקיד</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} hover>
                      <TableCell align="right">{user.name}</TableCell>
                      <TableCell align="right">{user.email}</TableCell>
                      <TableCell align="right">{getRoleLabel(user.role)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Container>
      </Box>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>הוסף משתמש חדש</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            fullWidth
            label="שם"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            margin="normal"
            InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
          />
          <TextField
            fullWidth
            label="אימייל"
            type="email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            margin="normal"
            InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
          />
          <TextField
            fullWidth
            label="סיסמה"
            type="password"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            margin="normal"
            InputLabelProps={{ sx: { right: 0, left: 'auto' } }}
          />
          <FormControl fullWidth margin="normal">
            <InputLabel>תפקיד</InputLabel>
            <Select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value as 'admin' | 'agent' | 'customer' })}
              label="תפקיד"
            >
              <MenuItem value="admin">מנהל</MenuItem>
              <MenuItem value="agent">סוכן</MenuItem>
              <MenuItem value="customer">לקוח</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>ביטול</Button>
          <Button onClick={handleCreateUser} variant="contained" color="primary">
            יצור משתמש
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AdminUsers;