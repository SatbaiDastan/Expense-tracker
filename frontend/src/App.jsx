import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Budgets from './pages/Budgets';
import Navbar from './components/Navbar';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <LanguageProvider>
          <ThemeProvider>
            <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/*" element={
                  <PrivateRoute>
                    <div className="flex flex-col h-screen">
                      <Navbar />
                      <main className="flex-1 overflow-auto p-4 md:p-8">
                        <Routes>
                          <Route path="/" element={<Dashboard />} />
                          <Route path="/expenses" element={<Expenses />} />
                          <Route path="/budgets" element={<Budgets />} />
                          <Route path="/profile" element={<Profile />} />
                          <Route path="*" element={<Navigate to="/" />} />
                        </Routes>
                      </main>
                    </div>
                  </PrivateRoute>
                } />
              </Routes>
            </div>
          </ThemeProvider>
        </LanguageProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
