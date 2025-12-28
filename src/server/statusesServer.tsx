// import axios from 'axios';
// import type { Status } from '../types/status';


// const fetchStatusesServer = async (): Promise<Status[]> => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//         throw new Error('No token found');
//     }

//     const response = await axios.get(`http://localhost:4000/statuses`, {
//         headers: {
//             Authorization: `Bearer ${token}`,
//         },
//     });

//     return response.data;
// };

// export default fetchStatusesServer;
