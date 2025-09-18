import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AuthLayout from './components/layouts/AuthLayout'
import DashboardLayout from './components/layouts/DashboardLayout'
import Login from './components/auth/Login'
import ProtectedRoute from './components/auth/ProtectedRoute'
import StudentDashboard from './pages/student/Dashboard'
import StaffDashboard from './pages/staff/Dashboard'
import HODDashboard from './pages/hod/Dashboard'
import AdminDashboard from './pages/admin/Dashboard'

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<div>Forgot Password</div>} />
        </Route>

        {/* Protected Routes */}
        <Route path="/" element={<ProtectedRoute />}>
          <Route path="student/*" element={
            <DashboardLayout role="student">
              <StudentDashboard />
            </DashboardLayout>
          } />
          <Route path="staff/*" element={
            <DashboardLayout role="staff">
              <StaffDashboard />
            </DashboardLayout>
          } />
          <Route path="hod/*" element={
            <DashboardLayout role="hod">
              <HODDashboard />
            </DashboardLayout>
          } />
          <Route path="admin/*" element={
            <DashboardLayout role="admin">
              <AdminDashboard />
            </DashboardLayout>
          } />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
      <Toaster position="top-right" />
    </>
  )
}

export default App