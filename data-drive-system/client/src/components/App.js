import React, { useState } from 'react';
import Auth from './Auth';
import FileManager from './FileManager';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  const onLogin = (token) => {
    localStorage.setItem('token', token);
    setToken(token);
  };

  const onLogout = () => {
    localStorage.removeItem('token');
    setToken('');
  };

  return (
    <div style={{ padding: 20 }}>
      {!token ? (
        <Auth onLogin={onLogin} />
      ) : (
        <FileManager token={token} onLogout={onLogout} />
      )}
    </div>
  );
}

export default App;
