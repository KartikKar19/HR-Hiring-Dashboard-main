
import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import ResumeCard from '../components/dashboard/ResumeCard';

const ShortlistedPage: React.FC = () => {
    const { resumes } = useContext(AppContext);

    const shortlistedResumes = resumes.filter(r => r.feedback.overallScore >= 80);

    return (
        <div className="min-h-screen bg-[#060010] text-white pt-24">
            <section className="px-4 py-12 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                            Shortlisted Candidates
                        </h1>
                        <p className="mt-4 text-lg text-gray-400">
                            Showing resumes with an overall score of 80 or higher.
                        </p>
                    </div>

                    {shortlistedResumes.length > 0 ? (
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {shortlistedResumes.map((resume) => (
                                <ResumeCard key={resume.id} resume={resume} />
                            ))}
                        </div>
                    ) : (
                         <div className="text-center py-16 bg-gray-800/30 rounded-xl">
                            <h2 className="text-2xl font-semibold text-gray-300">No Shortlisted Candidates</h2>
                            <p className="mt-2 text-gray-400">Scan resumes to find top-scoring applicants.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default ShortlistedPage;
