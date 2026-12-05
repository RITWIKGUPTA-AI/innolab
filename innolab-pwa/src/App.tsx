import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { LabProvider, useLab } from './context/LabContext';
import { BrandMark } from './components/common/BrandMark';

// Student / Check-In Desk Pages
import { StudentRegistrationPage } from './pages/student/StudentRegistrationPage';
import { StudentLoginPage } from './pages/student/StudentLoginPage';
import { StudentDashboardPage } from './pages/student/StudentDashboardPage';
import { NewBookingPage } from './pages/student/NewBookingPage';
import { BookingConfirmationPage } from './pages/student/BookingConfirmationPage';
import { MyBookingsPage } from './pages/student/MyBookingsPage';
import { GpsCheckInPage } from './pages/student/GpsCheckInPage';
import { StudentProfilePage } from './pages/student/StudentProfilePage';
import { ToastViewport } from './components/common/ToastViewport';

// Admin Console Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { BookingManagementPage } from './pages/admin/BookingManagementPage';
import { StudentManagementPage } from './pages/admin/StudentManagementPage';
import { SectionManagementPage } from './pages/admin/SectionManagementPage';
import { TimeSlotManagementPage } from './pages/admin/TimeSlotManagementPage';
import { LabSettingsPage } from './pages/admin/LabSettingsPage';
import { ReportsAnalyticsPage } from './pages/admin/ReportsAnalyticsPage';

// Lab In-Charge / Daily Sheet Pages
import { DailySchedulePage } from './pages/incharge/DailySchedulePage';
import { BookingVerificationPage } from './pages/incharge/BookingVerificationPage';
import { ManualCheckInPage } from './pages/incharge/ManualCheckInPage';

const SessionLoadingScreen: React.FC = () => (
  <div className="min-h-screen bg-[#091426] flex flex-col items-center justify-center gap-4 text-white px-4">
    <BrandMark tone="light" />
    <div className="flex items-center gap-2.5 text-sm text-slate-300 mt-2">
      <Loader2 className="w-4 h-4 animate-spin text-teal-400" />
      <span>Restoring session…</span>
    </div>
  </div>
);

const HomeRedirect: React.FC = () => {
  const { isAuthenticated, authLoading } = useLab();
  if (authLoading) return <SessionLoadingScreen />;
  return isAuthenticated ? (
    <Navigate to="/student/dashboard" replace />
  ) : (
    <Navigate to="/login" replace />
  );
};

const RequireAuth: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isAuthenticated, authLoading } = useLab();
  const location = useLocation();

  if (authLoading) {
    return <SessionLoadingScreen />;
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
};

export default function App() {
  return (
    <LabProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeRedirect />} />

          {/* Public Login Route ONLY (No public sign-up; staff users are created in Supabase dashboard) */}
          <Route path="/login" element={<StudentLoginPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Authenticated Student Registration (inserts into Supabase `students` table) */}
          <Route
            path="/register"
            element={
              <RequireAuth>
                <StudentRegistrationPage />
              </RequireAuth>
            }
          />

          {/* Protected Student / Check-In Portal */}
          <Route
            path="/student/dashboard"
            element={
              <RequireAuth>
                <StudentDashboardPage />
              </RequireAuth>
            }
          />
          <Route
            path="/student/book"
            element={
              <RequireAuth>
                <NewBookingPage />
              </RequireAuth>
            }
          />
          <Route
            path="/student/confirmation"
            element={
              <RequireAuth>
                <BookingConfirmationPage />
              </RequireAuth>
            }
          />
          <Route
            path="/student/confirmation/:bookingId"
            element={
              <RequireAuth>
                <BookingConfirmationPage />
              </RequireAuth>
            }
          />
          <Route
            path="/student/bookings"
            element={
              <RequireAuth>
                <MyBookingsPage />
              </RequireAuth>
            }
          />
          <Route
            path="/student/check-in"
            element={
              <RequireAuth>
                <GpsCheckInPage />
              </RequireAuth>
            }
          />
          <Route
            path="/student/check-in/:bookingId"
            element={
              <RequireAuth>
                <GpsCheckInPage />
              </RequireAuth>
            }
          />
          <Route
            path="/student/profile"
            element={
              <RequireAuth>
                <StudentProfilePage />
              </RequireAuth>
            }
          />

          {/* Protected Admin Console */}
          <Route
            path="/admin/dashboard"
            element={
              <RequireAuth>
                <AdminDashboardPage />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <RequireAuth>
                <BookingManagementPage />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/students"
            element={
              <RequireAuth>
                <StudentManagementPage />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/sections"
            element={
              <RequireAuth>
                <SectionManagementPage />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/slots"
            element={
              <RequireAuth>
                <TimeSlotManagementPage />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <RequireAuth>
                <LabSettingsPage />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <RequireAuth>
                <ReportsAnalyticsPage />
              </RequireAuth>
            }
          />

          {/* Protected Lab In-Charge / Daily Sheet Desk */}
          <Route
            path="/incharge/schedule"
            element={
              <RequireAuth>
                <DailySchedulePage />
              </RequireAuth>
            }
          />
          <Route
            path="/incharge/verify"
            element={
              <RequireAuth>
                <BookingVerificationPage />
              </RequireAuth>
            }
          />
          <Route
            path="/incharge/manual-checkin"
            element={
              <RequireAuth>
                <ManualCheckInPage />
              </RequireAuth>
            }
          />

          <Route path="*" element={<HomeRedirect />} />
        </Routes>
        <ToastViewport />
      </BrowserRouter>
    </LabProvider>
  );
}
