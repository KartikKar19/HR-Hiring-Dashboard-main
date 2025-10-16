
import React, { useContext } from 'react';
import MagicBento from '../components/dashboard/MagicBento';
import ResumeCard from '../components/dashboard/ResumeCard';
import { AppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const DashboardPage: React.FC = () => {
    const { resumes } = useContext(AppContext);
    
    return (
        <div className="min-h-screen bg-[#060010] text-white pt-20">
            <MagicBento />
            
            <section className="px-4 py-12 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                            Your Scanned Resumes
                        </h2>
                        {resumes.length === 0 && (
                            <p className="mt-4 text-lg text-gray-400">
                                You haven't scanned any resumes yet. Get started with the AI Resume Scanner!
                            </p>
                        )}
                    </div>

                    {resumes.length > 0 ? (
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {resumes.map((resume) => (
                                <ResumeCard key={resume.id} resume={resume} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center mt-10">
                             <Link to="/resume-screener" className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                                Scan Your First Resume
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default DashboardPage;
