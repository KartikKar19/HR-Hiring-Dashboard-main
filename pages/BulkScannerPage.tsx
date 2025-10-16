
import React, { useState, FormEvent, useContext } from 'react';
import { Link } from 'react-router-dom';
import FileUploader from '../components/shared/FileUploader';
import { analyzeResume } from '../services/geminiService';
import { AppContext } from '../context/AppContext';
import { generateUUID } from '../utils/utils';
import { Resume } from '../types';
import ScoreCircle from '../components/shared/ScoreCircle';

const BulkScannerPage: React.FC = () => {
    const { addResume } = useContext(AppContext);
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText, setStatusText] = useState('');
    const [error, setError] = useState('');
    const [files, setFiles] = useState<File[]>([]);
    const [results, setResults] = useState<Resume[]>([]);

    const handleFilesSelect = (selectedFiles: File[]) => {
        setFiles(selectedFiles);
        if (error && selectedFiles.length > 0) setError('');
    };

    const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (files.length === 0) {
            setError('Please upload at least one resume file.');
            return;
        }
        setError('');
        setResults([]);
        setIsProcessing(true);

        const formData = new FormData(e.currentTarget);
        const companyName = formData.get('company-name') as string;
        const jobTitle = formData.get('job-title') as string;
        const jobDescription = formData.get('job-description') as string;

        const newResults: Resume[] = [];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            try {
                setStatusText(`Analyzing ${file.name} (${i + 1} of ${files.length})...`);
                const feedback = await analyzeResume(file, jobTitle, jobDescription);
                const base64Image = await toBase64(file);
                
                const newResume = {
                    id: generateUUID(),
                    companyName,
                    jobTitle,
                    jobDescription,
                    feedback,
                    base64Image,
                    fileName: file.name,
                    fileSize: file.size,
                };

                addResume(newResume);
                newResults.push(newResume);
            } catch (err) {
                console.error(`Failed to process ${file.name}:`, err);
                // Optionally add failed files to a separate list to show the user
            }
        }
        
        newResults.sort((a, b) => b.feedback.overallScore - a.feedback.overallScore);
        setResults(newResults);
        setStatusText(`Analysis complete! Processed ${newResults.length} of ${files.length} resumes.`);
        setIsProcessing(false);
    };

    return (
        <main className="bg-[#060010] min-h-screen pt-24">
            <section className="max-w-6xl mx-auto px-4">
                <div className="text-center py-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white">Bulk Resume Screener</h1>
                    <p className="mt-4 text-lg text-gray-300">
                        Analyze multiple resumes against a job description and get a ranked list of candidates.
                    </p>
                    
                    {!isProcessing && !results.length && (
                         <form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-8 text-left max-w-4xl mx-auto">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="company-name" className="block text-sm font-medium text-gray-300 mb-2">Company Name (Optional)</label>
                                    <input type="text" name="company-name" id="company-name" placeholder="e.g., Google" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                                </div>
                                <div>
                                    <label htmlFor="job-title" className="block text-sm font-medium text-gray-300 mb-2">Job Title</label>
                                    <input type="text" name="job-title" id="job-title" placeholder="e.g., Senior Frontend Engineer" required className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                                </div>
                            </div>
                            <div>
                              <label htmlFor="job-description" className="block text-sm font-medium text-gray-300 mb-2">Job Description</label>
                              <textarea rows={6} name="job-description" id="job-description" placeholder="Paste the job description here..." required className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">Upload Resumes (PDF)</label>
                              <FileUploader onFilesSelect={handleFilesSelect} multiple={true} />
                               {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                            </div>
                            <button type="submit" className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
                              Analyze Resumes
                            </button>
                          </form>
                    )}

                    {(isProcessing || results.length > 0) && (
                        <div className="mt-8">
                            <h2 className="text-2xl text-purple-300">{statusText}</h2>
                            {isProcessing && (
                                <div className="flex justify-center mt-4">
                                    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-500"></div>
                                </div>
                            )}
                        </div>
                    )}
                    
                    {!isProcessing && results.length > 0 && (
                        <div className="mt-12 text-left">
                            <div className="bg-gray-800/50 border border-white/10 rounded-xl overflow-hidden">
                                <table className="w-full text-sm text-left text-gray-300">
                                    <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 w-16">Rank</th>
                                            <th scope="col" className="px-6 py-3">Candidate (File Name)</th>
                                            <th scope="col" className="px-6 py-3 text-center">Score</th>
                                            <th scope="col" className="px-6 py-3 text-center">ATS</th>
                                            <th scope="col" className="px-6 py-3"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {results.map((resume, index) => (
                                            <tr key={resume.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                                <td className="px-6 py-4 font-bold text-lg text-center">{index + 1}</td>
                                                <td className="px-6 py-4 font-medium text-white truncate max-w-sm">{resume.fileName}</td>
                                                <td className="px-6 py-4"><div className="mx-auto w-20"><ScoreCircle score={resume.feedback.overallScore} /></div></td>
                                                <td className="px-6 py-4 text-center font-semibold">{resume.feedback.ATS.score}</td>
                                                <td className="px-6 py-4 text-right">
                                                    <Link to={`/results/${resume.id}`} className="font-medium text-purple-400 hover:underline">View Report</Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <button onClick={() => setResults([])} className="mt-8 py-2 px-6 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors">
                                Start New Scan
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default BulkScannerPage;