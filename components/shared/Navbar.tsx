
import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const Navbar: React.FC = () => {
    const { logout } = useContext(AppContext);

    const activeLinkStyle = {
        color: '#a855f7',
        fontWeight: '600'
    };

    return (
        <nav className="fixed top-0 left-0 right-0 bg-[#060010]/80 backdrop-blur-sm p-4 z-50 border-b border-white/10">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-white">
                    <span className="text-purple-400">AI</span>Resume
                </Link>
                <div className="hidden md:flex items-center space-x-6 text-gray-300">
                    <NavLink to="/" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Dashboard</NavLink>
                    <NavLink to="/resume-screener" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Scanner</NavLink>
                    <NavLink to="/shortlisted" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Shortlisted</NavLink>
                </div>
                <button
                    onClick={logout}
                    className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
