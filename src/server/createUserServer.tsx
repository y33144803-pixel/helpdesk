import axios from 'axios';
import type { User, CreateUserAdmin } from '../types/user';

const API_URL = 'http://localhost:4000';

const createUserServer = async (userData: CreateUserAdmin): Promise<User> => {
    const token = localStorage.getItem('token');
    if (!token) {
        throw new Error('No token found');
    }

    const response = await axios.post(`${API_URL}/users`, userData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export default createUserServer;
