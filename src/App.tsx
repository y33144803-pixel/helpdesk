// import { Navigate, Route, Routes, Outlet } from 'react-router-dom';
// import Login from './pages/login';
// import Error_404 from './pages/error_404';
// import './App.css';
// import Register from './pages/register';
// import Dashboard from './pages/dashboard';
// import CreateTicket from './pages/createTicket';
// import Tickets from './pages/tickets';
// import TicketId from './pages/ticketId';
// import Admin from './pages/admin';
// import ProtectedRoute from './components/ProtectedRoute';
// import Navbar from './components/Navbar';
// import AdminUsers from './pages/UserManagement';

// function App() {
//   return (
//     <>
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         <Route path="/" element={<Navigate to="/login" replace />} />

//         <Route
//           element={
//             <ProtectedRoute>
//               <Navbar />
//               <main>
//                 <Outlet />
//               </main>
//             </ProtectedRoute>
//           }
//         >
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/tickets" element={<Tickets />} />
//           <Route path="/tickets/:id" element={<TicketId />} />
//           <Route
//             path="/tickets/new"
//             element={
//               <ProtectedRoute allowedRoles={['customer']}>
//                 <CreateTicket />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/dashboard"
//             element={
//               <ProtectedRoute allowedRoles={['admin']}>
//                 <Admin />
//               </ProtectedRoute>
//             }
//           />
//         </Route>

//         <Route
//           path="/admin/users"
//           element={
//             <ProtectedRoute allowedRoles={['admin']}>
//               <AdminUsers />
//             </ProtectedRoute>
//           }
//         />
//       </Route>


//       <Route path="*" element={<Error_404 />} />
//     </Routes >
//     </>
//   );
// }

// export default App;

import { Navigate, Route, Routes, Outlet } from 'react-router-dom';
import Login from './pages/login';
import Error_404 from './pages/error_404';
import './App.css';
import Register from './pages/register';
import Dashboard from './pages/dashboard';
import CreateTicket from './pages/createTicket';
import Tickets from './pages/tickets';
import TicketId from './pages/ticketId';
import Admin from './pages/admin';
// import AdminUsers from './pages/UserManagement';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import AdminUsers from './pages/userManagement';

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route
          element={
            <ProtectedRoute>
              <Navbar />
              <main>
                <Outlet />
              </main>
            </ProtectedRoute>
          }
        >
          {/* Customer/Agent Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/tickets/:id" element={<TicketId />} />
          <Route
            path="/tickets/new"
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <CreateTicket />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route path="*" element={<Error_404 />} />
      </Routes>
    </>
  );
}

export default App;