import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Prediction from './pages/Prediction';
import Upload from './pages/Upload';
import Analysis from './pages/Analysis';
import Risk from './pages/Risk';
import Reports from './pages/Reports';
import Login from './pages/Login';
import './App.css';

// Simple check to exclude layout on login page
const AppRoutes = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  const content = (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Dashboard />} />
      <Route path="/prediction" element={<Prediction />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/analysis" element={<Analysis />} />
      <Route path="/risk" element={<Risk />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  if (isLoginPage) return content;

  return <Layout>{content}</Layout>;
};

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
