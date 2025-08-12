import React, { useState } from 'react';
import api from '../services/api';

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async () => {
    try {
      if (isRegister) {
        await api.post('/auth/register', { email, password });
        alert('Registered! Please login now.');
        setIsRegister(false);
      } else {
        const res = await api.post('/auth/login', { email, password });
        onLogin(res.data.token);
        alert('Logged in!');
      }
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <h2>{isRegister ? 'Register' : 'Login'}</h2>
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        type="email"
      />
      <input
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        type="password"
      />
      <button onClick={submit}>{isRegister ? 'Register' : 'Login'}</button>
      <p>
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Login' : 'Register'}
        </button>
      </p>
    </div>
  );
}

export default Auth;
