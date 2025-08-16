import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  FaBars, 
  FaTimes, 
  FaUser, 
  FaWallet, 
  FaPlus, 
  FaSignOutAlt,
  FaCog,
  FaBell
} from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleProfile = () => setIsProfileOpen(!isProfileOpen);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-white shadow-medium border-b border-secondary-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="text-xl font-bold text-gradient">CampusGigs</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/gigs" 
              className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 font-medium"
            >
              Browse Gigs
            </Link>
            
            {user ? (
              <>
                <Link 
                  to="/create-gig" 
                  className="btn-primary"
                >
                  <FaPlus className="w-4 h-4 mr-2" />
                  Post Gig
                </Link>
                
                {/* Notifications */}
                <button className="relative p-2 text-secondary-600 hover:text-primary-600 transition-colors duration-200">
                  <FaBell className="w-5 h-5" />
                  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-error-500"></span>
                </button>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={toggleProfile}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-secondary-100 transition-colors duration-200"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
                      {user.avatar ? (
                        <img 
                          src={user.avatar} 
                          alt={user.firstName} 
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        <FaUser className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <span className="text-secondary-700 font-medium hidden lg:block">
                      {user.firstName}
                    </span>
                  </button>

                  {/* Profile Dropdown Menu */}
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-strong border border-secondary-100 py-2 z-50">
                      <Link
                        to="/dashboard"
                        className="flex items-center px-4 py-2 text-secondary-700 hover:bg-secondary-50 transition-colors duration-200"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <FaCog className="w-4 h-4 mr-3" />
                        Dashboard
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 text-secondary-700 hover:bg-secondary-50 transition-colors duration-200"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <FaUser className="w-4 h-4 mr-3" />
                        Profile
                      </Link>
                      <Link
                        to="/wallet"
                        className="flex items-center px-4 py-2 text-secondary-700 hover:bg-secondary-50 transition-colors duration-200"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <FaWallet className="w-4 h-4 mr-3" />
                        Wallet
                      </Link>
                      <hr className="my-2 border-secondary-100" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-error-600 hover:bg-error-50 transition-colors duration-200"
                      >
                        <FaSignOutAlt className="w-4 h-4 mr-3" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 font-medium"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="btn-primary"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-lg text-secondary-600 hover:text-primary-600 hover:bg-secondary-100 transition-colors duration-200"
            >
              {isMenuOpen ? (
                <FaTimes className="w-6 h-6" />
              ) : (
                <FaBars className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-secondary-100 py-4">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/gigs" 
                className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 font-medium"
                onClick={closeMenu}
              >
                Browse Gigs
              </Link>
              
              {user ? (
                <>
                  <Link 
                    to="/create-gig" 
                    className="btn-primary w-full justify-center"
                    onClick={closeMenu}
                  >
                    <FaPlus className="w-4 h-4 mr-2" />
                    Post Gig
                  </Link>
                  <Link 
                    to="/dashboard" 
                    className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 font-medium"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/profile" 
                    className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 font-medium"
                    onClick={closeMenu}
                  >
                    Profile
                  </Link>
                  <Link 
                    to="/wallet" 
                    className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 font-medium"
                    onClick={closeMenu}
                  >
                    Wallet
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left text-error-600 hover:text-error-700 transition-colors duration-200 font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 font-medium"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="btn-primary w-full justify-center"
                    onClick={closeMenu}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 