import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.js';
import Layout from './components/common/Layout.js';
import Dashboard from './pages/Dashboard.js';
import Login from './pages/Login.js';
import POS from './pages/POS.js';
import Products from './pages/Products.js';
import Sales from './pages/Sales.js';
import Users from './pages/Users.js';
import Purchases from './pages/Purchases.js';
import Expenses from './pages/Expenses.js';
import Payroll from './pages/Payroll.js';
import Assets from './pages/Assets.js';
import Banking from './pages/Banking.js';
import Reports from './pages/Report.js';
import UserForm from './components/users/UserForm.js';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          {/* Expose registration form as a standalone route (no Layout) */}
          <Route path="/user/new" element={<UserForm />} />
          <Route path="/*" element={
            <Layout>
              <Routes>
                <Route path="/" element={<Navigate to="/user/new"/>} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/pos" element={<POS />} />
                <Route path="/products" element={<Products />} />
                <Route path="/sales" element={<Sales />} />
                <Route path="/users" element={<Users />} />
                <Route path="/purchases" element={<Purchases />} />
                <Route path="/expenses" element={<Expenses />} />
                <Route path="/payroll" element={<Payroll />} />
                <Route path="/assets" element={<Assets />} />
                <Route path="/banking" element={<Banking />} />
                <Route path="/reports" element={<Reports />} /> {/* Fixed */}
              </Routes>
            </Layout>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;