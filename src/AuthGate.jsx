
import React, { useState } from 'react';

export default function AuthGate({ children }) {
  const [token, setToken] = useState(
    localStorage.getItem('assignment7-token') ||
    sessionStorage.getItem('assignment7-token')
  );

  const [username, setUsername] = useState(
    localStorage.getItem('assignment7-user') ||
    sessionStorage.getItem('assignment7-user') ||
    ''
  );

  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const strength = password.length === 0
    ? 'Not entered'
    : password.length < 6
    ? 'Weak'
    : password.length < 10
    ? 'Medium'
    : 'Strong';

  function login(e) {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Username is required.');
      return;
    }

    if (!password) {
      setError('Password is required.');
      return;
    }

    const simulatedToken = 'jwt-demo-' + Date.now();

    localStorage.removeItem('assignment7-token');
    localStorage.removeItem('assignment7-user');
    sessionStorage.removeItem('assignment7-token');
    sessionStorage.removeItem('assignment7-user');

    const storage = remember ? localStorage : sessionStorage;

    storage.setItem('assignment7-token', simulatedToken);
    storage.setItem('assignment7-user', username.trim());

    setToken(simulatedToken);
    setUsername(username.trim());
    setPassword('');
  }

  function logout() {
    localStorage.removeItem('assignment7-token');
    localStorage.removeItem('assignment7-user');
    sessionStorage.removeItem('assignment7-token');
    sessionStorage.removeItem('assignment7-user');

    setToken(null);
    setUsername('');
    setPassword('');
    setError('');
  }

  if (!token) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f3f5fa',
        padding: '20px',
        boxSizing: 'border-box'
      }}>
        <form onSubmit={login} style={{
          width: '100%',
          maxWidth: '390px',
          background: 'white',
          padding: '30px',
          borderRadius: '16px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
          boxSizing: 'border-box'
        }}>
          <h1 style={{ textAlign: 'center' }}>Welcome Back</h1>
          <p style={{ textAlign: 'center', color: '#666' }}>
            Login to access your Task Manager
          </p>

          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
            style={{
              width: '100%',
              padding: '12px',
              margin: '8px 0 18px',
              boxSizing: 'border-box'
            }}
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            style={{
              width: '100%',
              padding: '12px',
              margin: '8px 0'
            }}
          />

          <p>
            Password Strength:{' '}
            <strong>{strength}</strong>
          </p>

          <label style={{ display: 'flex', gap: '8px', margin: '18px 0' }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={e => setRemember(e.target.checked)}
            />
            Remember Me
          </label>

          {error && (
            <p style={{ color: 'red' }}>{error}</p>
          )}

          <button type="submit" style={{
            width: '100%',
            padding: '13px',
            background: '#5145cd',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold'
          }}>
            Login
          </button>

          <p style={{
            textAlign: 'center',
            color: '#777',
            fontSize: '13px',
            marginTop: '18px'
          }}>
            Assignment 7 Demo: You can use any username
            and any non-empty password.
          </p>
        </form>
      </div>
    );
  }

  return (
    <>
      <div style={{
        background: '#24213f',
        color: 'white',
        padding: '12px 18px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        <span>Logged in as: {username}</span>
        <button onClick={logout} style={{
          padding: '9px 16px',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}>
          Logout
        </button>
      </div>

      {children}
    </>
  );
}
