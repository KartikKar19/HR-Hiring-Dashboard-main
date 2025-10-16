
import React from 'react';
import { Link } from 'react-router-dom';
import { Resume } from '../../types';
import ScoreCircle from '../shared/ScoreCircle';

interface ResumeCardProps {
    resume: Resume;
}

const ResumeCard: React.FC<ResumeCardProps> = ({ resume }) => {
    return (
        <Link to={`/results/${resume.id}`} className="block bg-gray-800/50 p-6 rounded-xl border border-white/10 shadow-lg hover:border-purple-500 hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start gap-4 mb-4">
                <div className="flex-1">
                    <h3 className="text-xl font-bold text-white truncate">{resume.jobTitle || 'Resume Analysis'}</h3>
                    <p className="text-sm text-gray-400 truncate">{resume.companyName || 'General'}</p>
                </div>
                <div className="flex-shrink-0">
                    <ScoreCircle score={resume.feedback.overallScore} />
                </div>
            </div>
            <div className="w-full h-48 bg-gray-700 rounded-lg flex items-center justify-center p-2 overflow-hidden">
                <div className="w-full h-full bg-gray-600 rounded flex items-center justify-center">
                    <p className="text-gray-400 text-xs text-center">{resume.fileName}</p>
                </div>
            </div>
        </Link>
    );
};

export default ResumeCard;
