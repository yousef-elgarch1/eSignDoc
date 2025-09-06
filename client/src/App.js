import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import DashboardPage from './components/DashboardPage';
import SendEmailPage from './components/SendEmailPage';
import RecipientsPage from './components/RecipientsPage';
import UploadDocumentsPage from './components/UploadDocumentsPage';
import OverviewPage from './components/OverviewPage';
import CongratsPage from './components/CongratsPage';
import StatusPage from './components/StatusPage';

const App = () => {
  const userName = 'User';

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/dashboard" element={<DashboardPage userName={userName} />} />
        <Route path="/send-email" element={<SendEmailPage />} />
        <Route path="/recipients" element={<RecipientsPage />} />
        <Route path="/upload-documents" element={<UploadDocumentsPage />} />
        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/congrats" element={<CongratsPage />} />
        <Route path="/check-status" element={<StatusPage />} />
      </Routes>
    </Router>
  );
};

export default App;

