import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { UserProvider } from './context/userProvider.tsx';
import TicketProvider from './context/ticketProvider.tsx';
import CommentsProvider from './context/commentsProvider.tsx';

createRoot(document.getElementById('root')!).render(
   <UserProvider>
    <TicketProvider>
      <CommentsProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CommentsProvider>
    </TicketProvider>
  </UserProvider>

)
