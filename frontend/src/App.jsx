import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import DonorDashboard from './pages/DonorDashboard';
import NGODashboard from './pages/NGODashboard';
import CorporateDashboard from './pages/CorporateDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CampaignList from './pages/CampaignList';
import CampaignDetail from './pages/CampaignDetail';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

// Redirect based on role
const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  if (user.role === 'donor') return <Navigate to="/donor" />;
  if (user.role === 'ngo') return <Navigate to="/ngo" />;
  if (user.role === 'corporate') return <Navigate to="/corporate" />;
  if (user.role === 'admin') return <Navigate to="/admin" />;

  return <Navigate to="/" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className="min-h-screen bg-gray-50 text-gray-900">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/campaigns" element={<div className="container mx-auto pt-20"><CampaignList /></div>} />
            <Route path="/campaigns/:id" element={<div className="container mx-auto pt-20"><CampaignDetail /></div>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<DashboardRedirect />} />

            <Route path="/donor/*" element={
              <ProtectedRoute allowedRoles={['donor']}>
                <div className="container mx-auto px-4 py-8">
                  <DonorDashboard />
                </div>
              </ProtectedRoute>
            } />

            <Route path="/ngo/*" element={
              <ProtectedRoute allowedRoles={['ngo']}>
                <div className="container mx-auto px-4 py-8">
                  <NGODashboard />
                </div>
              </ProtectedRoute>
            } />

            <Route path="/corporate/*" element={
              <ProtectedRoute allowedRoles={['corporate']}>
                <div className="container mx-auto px-4 py-8">
                  <CorporateDashboard />
                </div>
              </ProtectedRoute>
            } />

            <Route path="/admin/*" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <div className="container mx-auto px-4 py-8">
                  <AdminDashboard />
                </div>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
