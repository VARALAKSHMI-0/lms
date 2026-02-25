import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './hooks/useAuth';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CourseBrowsePage from './pages/CourseBrowsePage';
import AdminDashboard from './pages/AdminDashboard';
import AdminDashboardMain from './pages/AdminDashboardMain';
import InstructorDashboard from './pages/InstructorDashboard';
import StudentCoursesPage from './pages/StudentCoursesPage';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentPage from './pages/StudentPage';
import TeacherPage from './pages/TeacherPage';
import AdminPage from './pages/AdminPage';

function App() {
  const { loadUser } = useAuth();

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/courses" element={<CourseBrowsePage />} />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requiredRoles={['Admin']}>
                <AdminDashboardMain />
              </ProtectedRoute>
            }
          />

          {/* Admin Home */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRoles={["Admin"]}>
                <AdminPage />
              </ProtectedRoute>
            }
          />

          {/* Instructor Routes */}
          <Route
            path="/instructor/dashboard"
            element={
              <ProtectedRoute requiredRoles={['Instructor']}>
                <InstructorDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/dashboard"
            element={
              <ProtectedRoute requiredRoles={["Instructor","ContentCreator"]}>
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />

          {/* Teacher Home */}
          <Route
            path="/teacher"
            element={
              <ProtectedRoute requiredRoles={["Instructor"]}>
                <TeacherPage />
              </ProtectedRoute>
            }
          />

          {/* Student Routes */}
          <Route
            path="/student/courses"
            element={
              <ProtectedRoute requiredRoles={['Student']}>
                <StudentCoursesPage />
              </ProtectedRoute>
            }
          />

          {/* Student Home */}
          <Route
            path="/student"
            element={
              <ProtectedRoute requiredRoles={["Student"]}>
                <StudentPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute requiredRoles={["Student"]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 Route */}
          <Route
            path="*"
            element={
              <div className="text-center py-12">
                <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
              </div>
            }
          />
        </Routes>
      </main>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </Router>
  );
}

export default App;
