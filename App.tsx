
import React, { useContext } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppContext } from './context/AppContext';

import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ResumeScannerPage from './pages/ResumeScannerPage';
import SuggestionsGeneratorPage from './pages/SuggestionsGeneratorPage';
import ShortlistedPage from './pages/ShortlistedPage';
import ResultsPage from './pages/ResultsPage';
import NotFoundPage from './pages/NotFoundPage';
import Navbar from './components/shared/Navbar';
import BulkScannerPage from './pages/BulkScannerPage';

const App: React.FC = () => {
  const { isAuthenticated } = useContext(AppContext);

  return (
    <HashRouter>
      <div className="min-h-screen bg-[#060010] text-white">
        {isAuthenticated && <Navbar />}
        <Routes>
          <Route path="/auth" element={!isAuthenticated ? <AuthPage /> : <Navigate to="/" />} />
          
          <Route path="/" element={isAuthenticated ? <DashboardPage /> : <Navigate to="/auth" />} />
          <Route path="/analytics" element={isAuthenticated ? <AnalyticsPage /> : <Navigate to="/auth" />} />
          <Route path="/resume-screener" element={isAuthenticated ? <ResumeScannerPage /> : <Navigate to="/auth" />} />
          <Route path="/suggestions" element={isAuthenticated ? <SuggestionsGeneratorPage /> : <Navigate to="/auth" />} />
          <Route path="/shortlisted" element={isAuthenticated ? <ShortlistedPage /> : <Navigate to="/auth" />} />
          <Route path="/results/:id" element={isAuthenticated ? <ResultsPage /> : <Navigate to="/auth" />} />
          <Route path="/bulk-scanner" element={isAuthenticated ? <BulkScannerPage /> : <Navigate to="/auth" />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;