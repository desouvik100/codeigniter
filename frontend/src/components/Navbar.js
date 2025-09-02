import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Users, GraduationCap, Home } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Don't show navbar on auth pages
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            MERN Auth App
          </Link>
          
          <ul className="navbar-nav">
            <li>
              <Link to="/" className="nav-link">
                <Home size={18} style={{ marginRight: '5px' }} />
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/teachers" className="nav-link">
                <GraduationCap size={18} style={{ marginRight: '5px' }} />
                Teachers
              </Link>
            </li>
            <li>
              <Link to="/users" className="nav-link">
                <Users size={18} style={{ marginRight: '5px' }} />
                Users
              </Link>
            </li>
            <li>
              <Link to="/profile" className="nav-link">
                <User size={18} style={{ marginRight: '5px' }} />
                Profile
              </Link>
            </li>
            <li>
              <span className="nav-link" style={{ cursor: 'default' }}>
                Welcome, {user?.firstName}
              </span>
            </li>
            <li>
              <button 
                onClick={handleLogout} 
                className="nav-link" 
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <LogOut size={18} style={{ marginRight: '5px' }} />
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;