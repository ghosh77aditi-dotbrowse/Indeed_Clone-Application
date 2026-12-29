import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';

import { HomePage } from './pages/HomePage';
import { JobDetailPage } from './pages/JobDetailPage';
import { CompanyReviewsPage } from './pages/CompanyReviewsPage';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { CompanyComparePage } from './pages/CompanyComparePage';
import { SalaryGuidePage } from './pages/SalaryGuidePage';
import { ResumeBuilderPage } from './pages/ResumeBuilderPage';
import { InterviewPrepPage } from './pages/InterviewPrepPage';
import { MyApplicationsPage } from './pages/MyApplicationsPage';
import { SavedJobsPage } from './pages/SavedJobsPage';
import { PostJobPage } from './pages/PostJobPage';
import { EmployerDashboardPage } from './pages/EmployerDashboardPage';
import { ProfilePage } from './pages/ProfilePage';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Global Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            borderRadius: '12px',
            background: '#2d2d2d',
            color: '#fff',
            fontSize: '13px',
            fontWeight: 500,
          },
        }}
      />

      {/* Main Top Navigation */}
      <Navbar />

      {/* Auth Modal for Sign In / Register */}
      <AuthModal />

      {/* Application Routing */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />
          <Route path="/companies" element={<CompanyReviewsPage />} />
          <Route path="/companies/compare" element={<CompanyComparePage />} />
          <Route path="/companies/:id" element={<CompanyDetailPage />} />
          <Route path="/salaries" element={<SalaryGuidePage />} />
          <Route path="/resume-builder" element={<ResumeBuilderPage />} />
          <Route path="/interview-prep" element={<InterviewPrepPage />} />
          <Route path="/my-applications" element={<MyApplicationsPage />} />
          <Route path="/saved-jobs" element={<SavedJobsPage />} />
          <Route path="/employer/post-job" element={<PostJobPage />} />
          <Route path="/employer/dashboard" element={<EmployerDashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
