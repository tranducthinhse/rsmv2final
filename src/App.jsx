// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from './lib/supabaseClient'; 
import AuthForm from './components/AuthForm';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import ViewCV from './pages/ViewCV';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) setIsGuest(false);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center text-gray-500">Đang tải...</div>;

  const isAuthenticated = session || isGuest;

  return (
    // QUAN TRỌNG: BrowserRouter phải bao bọc tất cả
    <BrowserRouter>
      <Routes>
        {/* Route CÔNG KHAI (Đặt trước phần kiểm tra đăng nhập) */}
        <Route path="/view/:id" element={<ViewCV />} />

        {/* Các Route yêu cầu đăng nhập */}
        {!isAuthenticated ? (
           <Route path="*" element={<AuthForm onGuestLogin={() => setIsGuest(true)} />} />
        ) : (
           <>
             <Route path="/" element={<Dashboard session={session} isGuest={isGuest} />} />
             <Route path="/editor/:id" element={<Editor />} />
             <Route path="*" element={<Navigate to="/" />} />
           </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;