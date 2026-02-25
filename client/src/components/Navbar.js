import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  const roleNavigation = {
    Admin: [
      { label: 'Dashboard', path: '/admin/dashboard' },
      { label: 'Users', path: '/admin/users' },
      { label: 'Courses', path: '/admin/courses' },
    ],
    Instructor: [
      { label: 'Dashboard', path: '/teacher/dashboard' },
      { label: 'My Courses', path: '/instructor/courses' },
    ],
    Student: [
      { label: 'Dashboard', path: '/student/dashboard' },
      { label: 'Browse', path: '/courses' },
      { label: 'My Courses', path: '/student/courses' },
    ],
    ContentCreator: [
      { label: 'Dashboard', path: '/creator/dashboard' },
      { label: 'Content', path: '/creator/content' },
    ],
  };

  const links = user ? roleNavigation[user.role] || [] : [];

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">
            LMS
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  location.pathname === link.path ? 'text-yellow-300' : 'hover:text-gray-200'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span>{user?.name}</span>
                <button
                  onClick={logout}
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-x-4">
                <Link to="/login" className="hover:text-gray-200">
                  Login
                </Link>
                <Link to="/register" className="bg-yellow-500 px-4 py-2 rounded text-blue-600">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-4 py-2 hover:bg-blue-700"
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="block w-full text-left px-4 py-2 hover:bg-blue-700"
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="block px-4 py-2 hover:bg-blue-700">
                  Login
                </Link>
                <Link to="/register" className="block px-4 py-2 hover:bg-blue-700">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
