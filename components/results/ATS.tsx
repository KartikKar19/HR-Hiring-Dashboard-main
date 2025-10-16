
import React from 'react';
import { ATSFeedback } from '../../types';

const ATS: React.FC<ATSFeedback> = ({ score, tips }) => {
  const gradientClass = score > 79 ? 'from-green-500/20' : score > 49 ? 'from-yellow-500/20' : 'from-red-500/20';
  const subtitle = score > 79 ? 'Excellent Job!' : score > 49 ? 'Good Start' : 'Needs Improvement';
  const iconColor = score > 79 ? 'text-green-400' : score > 49 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className={`bg-gradient-to-b ${gradientClass} to-transparent rounded-xl p-6 border border-white/10`}>
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-2 rounded-full bg-gray-700 ${iconColor}`}>
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold">ATS Score: {score}/100</h2>
          <p className="text-gray-400">{subtitle}</p>
        </div>
      </div>
      <p className="text-gray-300 mb-6">This score represents how well your resume is likely to perform in Applicant Tracking Systems.</p>
      <div className="space-y-3">
        {tips.map((suggestion, index) => (
          <div key={index} className="flex items-start gap-3">
            {suggestion.type === 'good' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 text-green-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 text-yellow-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" /></svg>
            )}
            <p className={suggestion.type === "good" ? "text-gray-300" : "text-yellow-200"}>{suggestion.tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ATS;
