
import { useAuth } from '../context/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

const DoctorRoute = () => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'doctor') {
    
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />; 
};

export default DoctorRoute;