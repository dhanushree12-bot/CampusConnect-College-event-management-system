import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CategoryList from './pages/CategoryList';
import OpportunityDetail from './pages/OpportunityDetail';
import Dashboard from './pages/Dashboard';
import AdminForm from './pages/AdminForm';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return children;
};

const ProtectedAdmin = ({ children }) => {
  const { user } = useAuth();
  if (!user || user.role !== 'admin') return <Navigate to="/" />;
  return children;
};

function AppRoutes() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/category/:category" element={<CategoryList />} />
          <Route path="/opportunity/:id" element={<OpportunityDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin/create" element={<ProtectedAdmin><AdminForm /></ProtectedAdmin>} />
          <Route path="/admin/edit/:id" element={<ProtectedAdmin><AdminForm /></ProtectedAdmin>} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
