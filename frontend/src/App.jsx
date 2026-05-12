import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import ReportForm from './screens/ReportForm';
import ReportList from './screens/ReportList';
import ReportDetail from './screens/ReportDetail';
import InfoScreen from './screens/InfoScreen';
import ContactScreen from './screens/ContactScreen';
import AdminLogin from './screens/AdminLogin';
import AdminPanel from './screens/AdminPanel';
import BottomNav from './components/BottomNav';

// Admin route guard
const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('admin_token');
  return token ? children : <Navigate to="/admin" replace />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<><HomeScreen /><BottomNav /></>} />
        <Route path="/lapor" element={<><ReportForm /><BottomNav /></>} />
        <Route path="/laporan" element={<><ReportList /><BottomNav /></>} />
        <Route path="/laporan/:id" element={<><ReportDetail /><BottomNav /></>} />
        <Route path="/info" element={<><InfoScreen /><BottomNav /></>} />
        <Route path="/kontak" element={<><ContactScreen /><BottomNav /></>} />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/panel" element={
          <AdminRoute><AdminPanel /></AdminRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
