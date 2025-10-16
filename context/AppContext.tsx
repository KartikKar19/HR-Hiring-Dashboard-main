
import React, { createContext, useState, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Resume } from '../types';

interface AppContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  resumes: Resume[];
  addResume: (resume: Resume) => void;
  getResumeById: (id: string) => Resume | undefined;
}

export const AppContext = createContext<AppContextType>({
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
  resumes: [],
  addResume: () => {},
  getResumeById: () => undefined,
});

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [resumes, setResumes] = useLocalStorage<Resume[]>('resumes', []);

  const login = () => setIsAuthenticated(true);
  const logout = () => {
      setIsAuthenticated(false);
      // Optional: clear resumes on logout
      // setResumes([]);
  };

  const addResume = (resume: Resume) => {
    setResumes(prevResumes => [resume, ...prevResumes]);
  };
  
  const getResumeById = (id: string): Resume | undefined => {
    return resumes.find(resume => resume.id === id);
  };

  const value = {
    isAuthenticated,
    login,
    logout,
    resumes,
    addResume,
    getResumeById,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
