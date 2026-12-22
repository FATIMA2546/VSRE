import React, { useState } from 'react';
import { loginUser } from '../Services/api';

const LoginPage = ({ onLoginSuccess, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      onLoginSuccess(res.data.user);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="card" style={{ maxWidth: '400px', margin: '80px auto' }}>
      <h3 style={{ color: '#8c7ae6', marginBottom: '10px' }}>VideoSync</h3>
      <h2>Welcome</h2>
      <p style={{ color: '#a09cb8', marginBottom: '20px' }}>Log in to your account</p>
      {error && <p style={{ color: '#ff6b6b', marginBottom: '10px' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input className="input-field" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Password</label>
        <input className="input-field" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="btn-primary" style={{ width: '100%' }} type="submit">Log in</button>
      </form>
      <p style={{ marginTop: '15px', textAlign: 'center', color: '#a09cb8' }}>
        New here? <span style={{ color: '#8c7ae6', cursor: 'pointer' }} onClick={() => onNavigate('signup')}>Sign up</span>
      </p>
    </div>
  );
};

export default LoginPage;
