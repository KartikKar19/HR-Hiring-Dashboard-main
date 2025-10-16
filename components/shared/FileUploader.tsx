
import React, { useState, ChangeEvent } from 'react';
import { formatSize } from '../../utils/utils';

interface FileUploaderProps {
  onFilesSelect: (files: File[]) => void;
  multiple?: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFilesSelect, multiple = false }) => {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles.length > 0) {
      const validFiles = selectedFiles.filter(
        file => file.type === 'application/pdf' && file.size <= 20 * 1024 * 1024
      );
      
      let newFiles: File[];
      if (multiple) {
        // Prevent duplicates
        newFiles = [...files, ...validFiles.filter(vf => !files.some(f => f.name === vf.name && f.size === vf.size))];
        setFiles(newFiles);
      } else {
        newFiles = validFiles.length > 0 ? [validFiles[0]] : [];
        setFiles(newFiles);
      }
      onFilesSelect(newFiles);
      
      // Reset input value to allow selecting the same file again after removing it
      e.target.value = '';
    }
  };

  const removeFile = (fileToRemove: File) => {
    const updatedFiles = files.filter(file => file !== fileToRemove);
    setFiles(updatedFiles);
    onFilesSelect(updatedFiles);
  };

  return (
    <div className="w-full p-1 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl">
        <div className="bg-gray-800/80 rounded-lg p-6 text-center border border-dashed border-gray-500">
            <input 
                type="file" 
                id="file-upload" 
                className="hidden" 
                accept=".pdf" 
                multiple={multiple}
                onChange={handleFileChange} 
            />
            {files.length > 0 ? (
                <div className="space-y-3">
                    {files.map((file, index) => (
                        <div key={index} className="flex items-center justify-between text-left w-full bg-gray-700/50 p-3 rounded-lg">
                            <div className="flex items-center gap-3 overflow-hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                <div className="overflow-hidden">
                                    <p className="text-sm font-medium text-gray-200 truncate">{file.name}</p>
                                    <p className="text-sm text-gray-400">{formatSize(file.size)}</p>
                                </div>
                            </div>
                            <button type="button" onClick={() => removeFile(file)} className="p-2 rounded-full hover:bg-gray-600 flex-shrink-0 ml-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                    ))}
                    {multiple && (
                         <label htmlFor="file-upload" className="cursor-pointer text-purple-400 font-semibold hover:text-purple-300 pt-2 block">
                            + Add more files
                         </label>
                    )}
                </div>
            ) : (
                <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="flex flex-col items-center">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                        <p className="text-lg text-gray-400">
                            <span className="font-semibold text-purple-400">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-sm text-gray-500">PDF (max 20MB)</p>
                    </div>
                </label>
            )}
        </div>
    </div>
  );
};

export default FileUploader;