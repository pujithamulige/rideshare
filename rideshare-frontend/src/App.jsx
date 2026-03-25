import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import RoutesPage from './pages/Routes'
import Booking from './pages/Booking'
import Complaint from './pages/Complaint'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageEmployees from './pages/admin/ManageEmployees'
import ManageRoutes from './pages/admin/ManageRoutes'
import ManageBookings from './pages/admin/ManageBookings'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Customer Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/routes" element={<RoutesPage />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/complaint" element={<Complaint />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/employees" element={<ManageEmployees />} />
        <Route path="/admin/routes" element={<ManageRoutes />} />
        <Route path="/admin/bookings" element={<ManageBookings />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App