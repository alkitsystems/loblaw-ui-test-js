import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      localStorage.setItem('username', username); // Store username on login
      window.dispatchEvent(new Event('storage')); // Notify NavBar
      navigate('/campaigns');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className='container login-container'>
      <h2 id='login-title' className='login-title'>
        Login
      </h2>
      <form
        className='login-form'
        aria-labelledby='login-title'
        onSubmit={handleSubmit}
      >
        <label htmlFor='username-input' className='login-label'>
          Username
        </label>
        <input
          id='username-input'
          type='text'
          className='login-input'
          placeholder='Enter Username'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          aria-required='true'
        />
        <label htmlFor='password-input' className='login-label'>
          Password
        </label>
        <input
          id='password-input'
          type='password'
          className='login-input'
          placeholder='Enter Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          aria-required='true'
          aria-invalid={!!error}
        />
        <button type='submit' className='login-btn' aria-label='Login'>
          Login
        </button>
      </form>
      {error && (
        <div className='error' role='alert'>
          {error}
        </div>
      )}
    </div>
  );
}

export default Login;
