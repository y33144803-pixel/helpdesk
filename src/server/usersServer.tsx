import axios from 'axios';
import type { User } from '../types/user';


const UsersServer = async (): Promise<User[]> => {
    const token = localStorage.getItem('token');
    if (!token) {
        throw new Error('No token found');
    }

    const response = await axios.get(`http://localhost:4000/users`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export default UsersServer;
