import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/Auth.jsx';
import { ui } from './config.js';
import Navbar from './components/Navbar.jsx';
import TabBar from './components/TabBar.jsx';
import Profile from './pages/Profile.jsx';
import Login from './pages/Login.jsx';
import Post from './pages/Post.jsx';
import Checkout from './pages/Checkout.jsx';
import Success from './pages/Success.jsx';

export default function App() {
  // Aplica a largura mobile definida em config.js (ui.mobileWidth).
  useEffect(() => {
    document.documentElement.style.setProperty('--app-width', `${ui.mobileWidth}px`);
  }, []);

  return (
    <AuthProvider>
      {/* Moldura "celular" — vale para os dois modos */}
      <div className="app-frame">
        {ui.singleScreen ? (
          <Profile />
        ) : (
          <>
            <Navbar />
            <Routes>
              <Route path="/" element={<Profile />} />
              <Route path="/login" element={<Login />} />
              <Route path="/post/:id" element={<Post />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<Success />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <TabBar />
          </>
        )}
      </div>
    </AuthProvider>
  );
}
