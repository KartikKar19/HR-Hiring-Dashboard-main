
import React, { useState, FormEvent, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUploader from '../components/shared/FileUploader';
import { analyzeResume } from '../services/geminiService';
import { AppContext } from '../context/AppContext';
import { generateUUID } from '../utils/utils';

const ResumeScannerPage: React.FC = () => {
  const navigate = useNavigate();
  const { addResume } = useContext(AppContext);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [error, setError] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleFileSelect = (selectedFiles: File[]) => {
    const selectedFile = selectedFiles[0] || null;
    setFile(selectedFile);
    if(error && selectedFile) setError('');
  };

  const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      setError('Please upload a resume file.');
      return;
    }
    setError('');

    const formData = new FormData(e.currentTarget);
    const companyName = formData.get('company-name') as string;
    const jobTitle = formData.get('job-title') as string;
    const jobDescription = formData.get('job-description') as string;

    setIsProcessing(true);
    try {
      setStatusText('Analyzing your resume with AI...');
      const feedback = await analyzeResume(file, jobTitle, jobDescription);
      
      setStatusText('Processing results...');
      const base64Image = await toBase64(file); // A placeholder, in a real app this would be a proper image render.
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
      setStatusText('Analysis complete. Redirecting...');
      
      setTimeout(() => {
          navigate(`/results/${newResume.id}`);
      }, 1000);

    } catch (err) {
      console.error(err);
      setError('An error occurred during analysis. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <main className="bg-[#060010] min-h-screen pt-24">
      <section className="max-w-4xl mx-auto px-4">
        <div className="text-center py-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">AI Resume Scanner</h1>
          {isProcessing ? (
            <div className="mt-8">
              <h2 className="text-2xl text-purple-300">{statusText}</h2>
              <div className="flex justify-center mt-4">
                 <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-500"></div>
              </div>
            </div>
          ) : (
            <>
              <p className="mt-4 text-lg text-gray-300">
                Upload your resume and provide job details for an in-depth AI-powered analysis.
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-8 text-left">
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
                  <label className="block text-sm font-medium text-gray-300 mb-2">Upload Resume (PDF)</label>
                  <FileUploader onFilesSelect={handleFileSelect} />
                   {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                </div>
                <button type="submit" className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
                  Analyze Resume
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
};

export default ResumeScannerPage;