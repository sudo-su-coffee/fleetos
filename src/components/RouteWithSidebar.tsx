import { Suspense, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { trpc } from '../utils/trpc';
import { useAuth } from '../hooks/useAuth';
import { PUBLIC_ROUTES } from '../AppRoutes';
import NavBar from './Navbar';
import Sidebar from './Sidebar';

const PrivateRouteWithSidebar = () => {
  //@ts-ignore
  const checklogin = trpc.auth.checklogin.useQuery();

  const { logout, user } = useAuth();

  useEffect(() => {
    if (checklogin?.isError) {
      logout();
    }

    return () => {};
  }, [checklogin]);

  if (!user?.email) {
    return <Navigate to={PUBLIC_ROUTES.SignIn.path} />;
  }

  if (user.email && user.invited === false) {
    return <Navigate to={PUBLIC_ROUTES.WaitForApproval.path} />;
  }

  return (
    <>
      <Sidebar />

      <main className="content">
        <NavBar />
        <Suspense fallback={<p>Loading...</p>}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
};

export default PrivateRouteWithSidebar;
