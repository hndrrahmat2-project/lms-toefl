import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import ProfileWizard from './pages/ProfileWizard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProgramsPage from './pages/admin/ProgramsPage';
import UsersPage from './pages/admin/UsersPage';
import UserDetailPage from './pages/admin/UserDetailPage';
import ContentPage from './pages/admin/ContentPage';
import EnrollmentPage from './pages/admin/EnrollmentPage';
import ClassesPage from './pages/admin/ClassesPage';
import PackagesPage from './pages/admin/PackagesPage';
import SubscriptionsPage from './pages/admin/SubscriptionsPage';
import PaymentsPage from './pages/admin/PaymentsPage';
import SettingsPage from './pages/admin/SettingsPage';
import DocsPage from './pages/admin/DocsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile-wizard" element={<ProfileWizard />} />
        <Route path="/app/dashboard" element={<AdminDashboard />} />
        <Route path="/app/programs" element={<ProgramsPage />} />
        <Route path="/app/users" element={<UsersPage />} />
        <Route path="/app/users/:id" element={<UserDetailPage />} />
        <Route path="/app/content" element={<ContentPage />} />
        <Route path="/app/enrollment" element={<EnrollmentPage />} />
        <Route path="/app/classes" element={<ClassesPage />} />
        <Route path="/app/packages" element={<PackagesPage />} />
        <Route path="/app/subscriptions" element={<SubscriptionsPage />} />
        <Route path="/app/payments" element={<PaymentsPage />} />
        <Route path="/app/settings" element={<SettingsPage />} />
        <Route path="/app/docs" element={<DocsPage />} />
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

