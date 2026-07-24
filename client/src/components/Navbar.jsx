import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path 
      ? "text-secondary font-bold border-b-2 border-secondary pb-1 font-body-md text-body-md"
      : "text-on-surface-variant hover:text-secondary transition-colors font-body-md text-body-md";
  };

  return (
    <header className={`w-full top-0 sticky z-50 bg-surface-container-lowest border-b border-outline-variant transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="flex justify-between items-center w-full px-lg py-md max-w-container-max mx-auto">
        <div className="flex items-center gap-xl">
          <Link to="/" className="font-headline-md text-headline-md font-bold text-primary">
            CareerStream
          </Link>
          <nav className="hidden md:flex gap-lg items-center">
            <Link to="/jobs" className={isActive('/jobs')}>Find Jobs</Link>
            {user?.role === 'employer' && (
              <Link to="/employer/post-job" className={isActive('/employer/post-job')}>Post a Job</Link>
            )}
          </nav>
        </div>
        <div className="flex items-center gap-md">
          {user ? (
            <>
              <Link
                to={user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard'}
                className="px-md py-sm rounded-xl text-on-surface-variant hover:bg-surface-container-low transition-all font-body-md"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="px-md py-sm rounded-xl text-on-surface-variant hover:bg-surface-container-low transition-all font-body-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-md py-sm rounded-xl text-on-surface-variant hover:bg-surface-container-low transition-all font-body-md">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-secondary text-white px-md py-sm rounded-xl font-bold hover:opacity-90 active:scale-95 transition-all font-body-md"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
