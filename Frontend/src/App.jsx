import React, { useState, useEffect } from 'react';
import './styles/theme.css';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import UploadPage from './pages/UploadPage';

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('landing');

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setPage('dashboard');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setPage('landing');
  };

  if (!user) {
    if (page === 'login') return <LoginPage onLoginSuccess={(u) => { setUser(u); setPage('dashboard'); }} onNavigate={setPage} />;
    if (page === 'signup') return <SignupPage onNavigate={setPage} />;
    return <LandingPage onNavigate={setPage} />;
  }

  return (
    <div className="app-layout">
      <Sidebar activePage={page} setActivePage={setPage} user={user} onLogout={handleLogout} />
      <main className="main-content">
        {page === 'dashboard' && <DashboardPage user={user} onGoUpload={() => setPage('upload')} />}
        {page === 'upload' && <UploadPage />}
      </main>
    </div>
  );
}

export default App;
