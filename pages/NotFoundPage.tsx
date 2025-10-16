
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-[#060010] text-white">
            <h1 className="text-6xl font-bold text-purple-400">404</h1>
            <h2 className="text-2xl font-semibold mt-4">Page Not Found</h2>
            <p className="text-gray-400 mt-2">The page you are looking for does not exist.</p>
            <Link to="/" className="mt-8 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
                Go to Dashboard
            </Link>
        </div>
    );
};

export default NotFoundPage;
