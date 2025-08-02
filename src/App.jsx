import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './components/Landing/LandingPage';
import Login from './components/Auth/Login';
// import Register from './components/Auth/Register';
import Commuter from './components/Commuter/commuter';
import DriverDashboard from './components/Driver/Dashboard';
import ProtectedRoute from './components/Shared/ProtectedRoute';
import Navbar from './components/Shared/Navbar';
import Admin from './components/Admin/Admin';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        
        <Routes>
          {/* Public landing page */}
          
          <Route path="/" element={<LandingPage />} />
          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          {/* <Route path="/register" element={<Register />} /> */}
          {/* Role-based dashboards */}
          <Route
            path="/Commuter/*"
            element={
                <Commuter />
            }
          />
          <Route
            path="/driver/*"
            element={
              <ProtectedRoute allowedRoles={['driver']}>
                <DriverDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Admin/*"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Admin/>
              </ProtectedRoute>
            }
          />
          {/* Fallback: redirect to landing page */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;