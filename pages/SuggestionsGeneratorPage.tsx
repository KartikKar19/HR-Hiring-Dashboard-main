
import React, { useState, FormEvent } from 'react';
import FileUploader from '../components/shared/FileUploader';
import { generateSuggestions } from '../services/geminiService';

const SuggestionsGeneratorPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState('');
  const [error, setError] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleFileSelect = (selectedFiles: File[]) => {
    setFile(selectedFiles[0] || null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuggestions('');
    setError('');

    const formData = new FormData(e.currentTarget);
    const jobTitle = formData.get('job-title') as string;
    const jobDescription = formData.get('job-description') as string;

    setIsLoading(true);
    try {
      const result = await generateSuggestions(jobTitle, jobDescription, file || undefined);
      setSuggestions(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating suggestions. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="bg-[#060010] min-h-screen pt-24">
      <section className="max-w-4xl mx-auto px-4">
        <div className="text-center py-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">AI Suggestions Generator</h1>
          <p className="mt-4 text-lg text-gray-300">
            Get AI-powered suggestions to improve your resume for a specific job role.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-8 text-left">
            <div>
              <label htmlFor="job-title" className="block text-sm font-medium text-gray-300 mb-2">Job Title</label>
              <input type="text" name="job-title" id="job-title" placeholder="e.g., Product Manager" required className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label htmlFor="job-description" className="block text-sm font-medium text-gray-300 mb-2">Job Description</label>
              <textarea rows={6} name="job-description" id="job-description" placeholder="Paste the job description here..." required className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Upload Current Resume (Optional)</label>
              <FileUploader onFilesSelect={handleFileSelect} />
            </div>
            <button type="submit" disabled={isLoading} className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex justify-center items-center">
              {isLoading ? (
                <>
                  <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></span>
                  Generating...
                </>
              ) : "Get Suggestions"}
            </button>
          </form>

          {error && <p className="text-red-400 text-center mt-4">{error}</p>}

          {suggestions && (
            <div className="mt-12 text-left bg-gray-800/50 p-6 rounded-xl border border-white/10">
              <h2 className="text-2xl font-bold mb-4">AI Suggestions</h2>
              <div className="prose prose-invert max-w-none whitespace-pre-wrap">{suggestions}</div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default SuggestionsGeneratorPage;