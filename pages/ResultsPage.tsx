import React, { useContext, useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Resume, Feedback } from '../types';
import ATS from '../components/results/ATS';
import Details from '../components/results/Details';
import ScoreCircle from '../components/shared/ScoreCircle';

const Summary: React.FC<{ feedback: Feedback }> = ({ feedback }) => (
    <div className="bg-gray-800/50 p-6 rounded-xl border border-white/10 shadow-lg">
        <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
                <ScoreCircle score={feedback.overallScore} />
            </div>
            <div>
                <h2 className="text-2xl font-bold mb-2">Overall Analysis</h2>
                <p className="text-gray-300">{feedback.summary}</p>
            </div>
        </div>
    </div>
);

const ResultsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { getResumeById } = useContext(AppContext);
    const [resume, setResume] = useState<Resume | undefined>(undefined);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            setResume(getResumeById(id));
        }
        setLoading(false);
    }, [id, getResumeById]);
    
    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    if (!resume) {
        return <Navigate to="/404" />;
    }

    return (
        <main className="pt-20 bg-[#0c031f]">
            <nav className="fixed top-0 left-0 right-0 bg-[#060010]/80 backdrop-blur-sm p-4 z-40 border-b border-white/10">
                <div className="max-w-7xl mx-auto">
                    <Link to="/" className="inline-flex items-center gap-2 text-purple-300 hover:text-purple-200 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Back to Dashboard</span>
                    </Link>
                </div>
            </nav>
            <div className="flex flex-col lg:flex-row w-full max-w-screen-2xl mx-auto">
                <section className="w-full lg:w-1/3 lg:h-screen lg:sticky top-0 p-8 flex items-center justify-center">
                    <div className="w-full h-full max-h-[85vh] p-2 bg-white/10 rounded-2xl border border-white/20 shadow-2xl">
                        {/* As rendering a PDF is complex, we'll use a placeholder or an image */}
                         <div className="w-full h-full bg-gray-700 rounded-lg flex flex-col items-center justify-center p-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                             <p className="text-center text-gray-300">Resume Preview</p>
                             <p className="text-xs text-center text-gray-400 mt-1">{resume.fileName}</p>
                         </div>
                    </div>
                </section>

                <section className="w-full lg:w-2/3 p-8 text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">Resume Review</h2>
                    <p className="text-lg text-gray-400 mb-8">{`For: ${resume.jobTitle}`}</p>
                    <div className="flex flex-col gap-8">
                        <Summary feedback={resume.feedback} />
                        {/* Fix: Changed prop 'suggestions' to 'tips' to match the ATS component's props. */}
                        <ATS score={resume.feedback.ATS.score} tips={resume.feedback.ATS.tips} />
                        <Details feedback={resume.feedback} />
                    </div>
                </section>
            </div>
        </main>
    );
};

export default ResultsPage;