
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider, useStore } from './store';
import { UserRole } from './types';

// Components
import MainNavbar from './components/MainNavbar';
import Footer from './components/Footer';

// Views - Store
import Home from './views/store/Home';
import Shop from './views/store/Shop';
import ProductDetail from './views/store/ProductDetail';
import CartPage from './views/store/CartPage';
import Profile from './views/store/Profile';
import Auth from './views/store/Auth';

// Views - Admin
import AdminDashboard from './views/admin/Dashboard';
import Inventory from './views/admin/Inventory';
import Orders from './views/admin/Orders';
import SiteSettings from './views/admin/SiteSettings';

// Views - Super Admin
import ControlCenter from './views/control/ControlCenter';
import UserManagement from './views/control/UserManagement';
import SystemLogs from './views/control/SystemLogs';

const ProtectedRoute: React.FC<{ 
  allowedRoles: UserRole[]; 
  isControlArea?: boolean;
  children: React.ReactNode 
}> = ({ allowedRoles, isControlArea, children }) => {
  const { currentUser } = useStore();
  
  if (!currentUser) return <Navigate to="/auth" />;
  
  if (isControlArea) {
    const hasSAKey = process.env.SUPER_ADMIN_ACCESS_KEY;
    const hasSAEmail = process.env.SUPER_ADMIN_EMAIL;
    const hasSA2FA = process.env.SUPER_ADMIN_2FA_SECRET;
    
    if (!hasSAKey || !hasSAEmail || !hasSA2FA) {
      return <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white font-mono">403 Forbidden | Security Lockdown</div>;
    }
  }

  if (!allowedRoles.includes(currentUser.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-md">
          <h1 className="text-6xl font-black text-red-600 mb-4 tracking-tighter">403</h1>
          <h2 className="text-2xl font-bold mb-4">Unauthorized</h2>
          <p className="text-gray-500 mb-8">Access restricted by security protocols.</p>
          <button onClick={() => window.location.hash = '#/'} className="w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition">Return to Home</button>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
};

const StoreLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col">
    <MainNavbar />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

const App: React.FC = () => {
  return (
    <StoreProvider>
      <Router>
        <Routes>
          <Route path="/" element={<StoreLayout><Home /></StoreLayout>} />
          <Route path="/shop" element={<StoreLayout><Shop /></StoreLayout>} />
          <Route path="/product/:id" element={<StoreLayout><ProductDetail /></StoreLayout>} />
          <Route path="/cart" element={<StoreLayout><CartPage /></StoreLayout>} />
          <Route path="/auth" element={<StoreLayout><Auth /></StoreLayout>} />
          <Route path="/profile" element={
            <ProtectedRoute allowedRoles={[UserRole.CUSTOMER, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
              <StoreLayout><Profile /></StoreLayout>
            </ProtectedRoute>
          } />

          {/* Admin */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
              <AdminDashboard />
            </ProtectedRoute>
          }>
            <Route index element={<Inventory />} />
            <Route path="orders" element={<Orders />} />
            <Route path="settings" element={<SiteSettings />} />
          </Route>

          {/* Super Admin - STRICT HIDDEN ROUTE */}
          <Route path="/control" element={
            <ProtectedRoute allowedRoles={[UserRole.SUPER_ADMIN]} isControlArea={true}>
              <ControlCenter />
            </ProtectedRoute>
          }>
            <Route index element={<UserManagement />} />
            <Route path="logs" element={<SystemLogs />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </StoreProvider>
  );
};

export default App;
