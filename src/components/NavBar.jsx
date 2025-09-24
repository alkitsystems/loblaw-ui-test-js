import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AppBar, Toolbar } from '@mui/material';
import { useState, useEffect } from 'react';

function NavBar() {
  const { isAuthenticated, logout } = useAuth();
  const [username, setUsername] = useState(
    localStorage.getItem('username') || ''
  );
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setUsername('');
    localStorage.removeItem('username');
    navigate('/');
  };

  useEffect(() => {
    const updateUsername = () =>
      setUsername(localStorage.getItem('username') || '');
    window.addEventListener('storage', updateUsername);
    return () => window.removeEventListener('storage', updateUsername);
  }, []);

  const showBackToCampaignsLink =
    isAuthenticated && location.pathname.startsWith('/dashboard');

  return (
    <AppBar position='static' sx={{ width: '100%' }}>
      <Toolbar component='nav' aria-label='Main navigation'>
        {showBackToCampaignsLink && (
          <NavLink
            to='/campaigns'
            className='navbar-item'
            aria-label='Back to Campaigns'
          >
            Back to Campaigns
          </NavLink>
        )}
        <div style={{ flexGrow: 1 }} />
        {isAuthenticated ? (
          <>
            <span
              className='navbar-item'
              aria-label={`Hello, ${username || 'User'}!`}
            >
              Hello, {username || 'User'}!
            </span>
            <button
              type='button'
              onClick={handleLogout}
              className='navbar-item'
              aria-label='Logout'
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink to='/' className='navbar-item' aria-label='Login'>
            Login
          </NavLink>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default NavBar;
