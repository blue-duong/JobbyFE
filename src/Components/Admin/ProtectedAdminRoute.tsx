import { Navigate, Outlet } from 'react-router-dom';

const ProtectedAdminRoute = () => {
  const user = JSON.parse(localStorage.getItem('User') || '{}');
  const isAdmin = user?.UserType === 'Admin';

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedAdminRoute;