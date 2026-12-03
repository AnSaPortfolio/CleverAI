import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';

import { Field } from './components/Field/Field';
import { ChatLayout } from './components/ChatLayout/ChatLayout';
import { ProtectedRoute } from './components/ProtectedRoutes';
import { Auth } from './pages/Auth/AuthPage';
import { Chat } from './pages/Chat/Chat';
import './App.css';
import { PageNotFound } from './pages/PageNotFound/PageNotFound';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Auth />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<ChatLayout />}>
              <Route index element={<Field />} />
              <Route
                path="chats/:chatId"
                element={
                  <>
                    <Chat />
                    <Field />
                  </>
                }
              />
            </Route>
          </Route>
          <Route path='*' element={<PageNotFound />}/>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
