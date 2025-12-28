// import axios from 'axios';
// import type { Priority } from '../types/priority';


// const PriorityServer = async (): Promise<Priority[]> => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//         throw new Error('No token found');
//     }

//     const response = await axios.get(`http://localhost:4000/pariority`, {
//         headers: {
//             Authorization: `Bearer ${token}`,
//         },
//     });

//     return response.data;
// };

// export default PriorityServer;
