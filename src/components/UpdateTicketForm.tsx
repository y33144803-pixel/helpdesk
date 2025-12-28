import React, { useState, useEffect } from 'react';
import useTicketContext from '../context/useTicketContext';
import useUserContext from '../context/useUserContext';
import {
    Box,
    Button,
    CircularProgress,
    Alert,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
} from '@mui/material';
import Swal from 'sweetalert2';
import axios from 'axios';
import type { Status } from '../types/status';
import type { Priority } from '../types/priority';

interface UpdateTicketFormProps {
    ticketId: number;
}


interface Agent {
    id: number;
    name: string;
    email: string;
    role: string;
}

const UpdateTicketForm: React.FC<UpdateTicketFormProps> = ({ ticketId }) => {
    const { updateTicket, fetchTicketById } = useTicketContext();
    // const { updateTicket } = useTicketContext();
    const { state: userState } = useUserContext();
    const [statusId, setStatusId] = useState('');
    const [priorityId, setPriorityId] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [loading, setLoading] = useState(false);
    const [statuses, setStatuses] = useState<Status[]>([]);
    const [priority, setPriority] = useState<Priority[]>([]);
    const [agents, setAgents] = useState<Agent[]>([]);
    const [fetchingData, setFetchingData] = useState(true);

    const isAdmin = userState.user?.role === 'admin';
    const isAgent = userState.user?.role === 'agent';


    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                const headers = token ? { Authorization: `Bearer ${token}` } : {};


                const statusesRes = await axios.get<Status[]>(
                    'http://localhost:4000/statuses',
                    { headers }
                );
                setStatuses(statusesRes.data);

                const PriorityRes = await axios.get<Priority[]>(
                    'http://localhost:4000/priorities',
                    { headers }
                );

                if (isAdmin) {
                    const agentsRes = await axios.get<Agent[]>(
                        'http://localhost:4000/users',
                        { headers }
                    );
                    setAgents(agentsRes.data.filter((u) => u.role === 'agent'));
                    setPriority(PriorityRes.data);

                }

            }
            finally {
                setFetchingData(false);
            }
        };

        fetchData();
    }, [isAdmin]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const updates: { status_id?: number; priority_id?: number; assigned_to?: number } = {};

        if (statusId && (isAdmin || isAgent)) {
            updates.status_id = parseInt(statusId, 10);
        }

        if (priorityId && (isAdmin || isAgent)) {
            updates.priority_id = parseInt(priorityId, 10);
        }

        if (assignedTo && isAdmin) {
            updates.assigned_to = parseInt(assignedTo, 10);
        }

        if (Object.keys(updates).length > 0) {
            try {
                setLoading(true);
                await updateTicket(String(ticketId), updates);
                await fetchTicketById(String(ticketId))
                Swal.fire({
                    icon: 'success',
                    title: 'בוצע בהצלחה',
                    text: 'הטיקט עודכן בהצלחה',
                });
                setStatusId('');
                setAssignedTo('');
            } catch {
                Swal.fire({
                    icon: 'error',
                    title: 'שגיאה',
                    text: 'Failed to update ticket',
                });
            } finally {
                setLoading(false);
            }
        }
    };

    if (fetchingData) {
        return <CircularProgress />;
    }

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                p: 2,
                border: '1px solid #ddd',
                borderRadius: 1,
                backgroundColor: '#f9f9f9',
            }}
        >
            <h4 style={{ marginTop: 0 }}>עדכן טיקט</h4>

            {(isAdmin || isAgent) && (<>
                <FormControl fullWidth>
                    <InputLabel>שנה סטטוס</InputLabel>
                    <Select
                        value={statusId}
                        onChange={(e) => setStatusId(e.target.value)}
                        label="שנה סטטוס"
                    >
                        <MenuItem value="">-- בחר סטטוס --</MenuItem>
                        {statuses.map((status) => (
                            <MenuItem key={status.id} value={status.id}>
                                {status.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </>)}
            {isAdmin && (<>
                <FormControl fullWidth>
                    <InputLabel>שנה דחיפות</InputLabel>
                    <Select
                        value={priorityId}
                        onChange={(e) => setPriorityId(e.target.value)}
                        label="שנה דחיפות"
                    >
                        <MenuItem value="">-- בחר דחיפות --</MenuItem>
                        {priority.map((priority) => (
                            <MenuItem key={priority.id} value={priority.id}>
                                {priority.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl fullWidth>
                    <InputLabel>הקצה לסוכן</InputLabel>
                    <Select
                        value={assignedTo}
                        onChange={(e) => setAssignedTo(e.target.value)}
                        label="הקצה לסוכן"
                    >
                        <MenuItem value="">-- בחר סוכן --</MenuItem>
                        {agents.map((agent) => (
                            <MenuItem key={agent.id} value={agent.id}>
                                {agent.name} ({agent.email})
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </>

            )}

            {!isAdmin && !isAgent && (
                <Alert severity="warning">
                    אין לך הרשאה לעדכן את הטיקט
                </Alert>
            )}

            <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading || (!isAdmin && !isAgent)}
            >
                {loading ? <CircularProgress size={24} /> : 'עדכן'}
            </Button>
        </Box>
    );
};

export default UpdateTicketForm;
