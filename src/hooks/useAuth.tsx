import { useQueryClient } from '@tanstack/react-query';
import { createContext, useContext, useMemo } from 'react';
import { toast } from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import { PROTECTED_ROUTES, PUBLIC_ROUTES } from '../AppRoutes';
import ga from '../components/Analytics/gaInit';
import { clearCookies } from '../utils/methods/methods';
import { trpc } from '../utils/trpc';
import { useLocalStorage } from './useLocalStorage';

// Preserve AuthContext across HMR (Hot Module Replacement) updates
// This prevents the context from being reset during development hot reload
let AuthContext;

if (import.meta.hot) {
  // During HMR, reuse the existing context stored in hot.data
  if (!import.meta.hot.data.authContext) {
    import.meta.hot.data.authContext = createContext(undefined);
  }
  AuthContext = import.meta.hot.data.authContext;
  
  // Accept HMR updates for this module without full reload
  import.meta.hot.accept();
} else {
  // Production: create context normally (no HMR)
  AuthContext = createContext(undefined);
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('user', null);
  const navigate = useNavigate();
  const location = useLocation();

  const logoutUser = trpc.auth.logoutUser.useMutation();
  const queryClient = useQueryClient();

  const login = (data) => {
    try {
      setUser(data?.data);
      ga?.setUserId(data?.data?.admin_id);
      ga?.setUserIdentificationId(data?.data?.admin_id);
      

      if (data?.status === 'pending') {
        toast.error('Your account is not activated yet');
        navigate(PUBLIC_ROUTES.WaitForApproval.path);
        return;
      }

      if(location.search.includes('redirect')) {
        navigate(location.search.split('redirect=')[1], { replace: true });
        return;
      }

      if (data?.roles?.indexOf('Manufacturer') > -1) {
        navigate(PROTECTED_ROUTES.IOT.path, { replace: true });
        return;
      }

      if (data?.roles?.indexOf('Financing') > -1) {
        // redirect Financing to IOT management page after login
        navigate(PROTECTED_ROUTES.FleetVehiclesListing.path, { replace: true });
        return;
      }

      navigate(PROTECTED_ROUTES.Dashboard.path, { replace: true });
    } catch (error) {
      console.log('error login', error);
    }
  };

  const logout = () => {
    logoutUser.mutate(
      {},
      {
        onSuccess: () => {
          localStorage.clear();
          setUser(null);
          queryClient.removeQueries();
          queryClient.invalidateQueries();
          sessionStorage.clear();
          clearCookies();
          navigate(`${PUBLIC_ROUTES.SignIn.path}?redirect=${window.location.pathname}`, { replace: true });
        },
        onError: () => {
          setUser(null);
          queryClient.removeQueries();
          queryClient.invalidateQueries();
          localStorage.clear();
          clearCookies();
          navigate(`${PUBLIC_ROUTES.SignIn.path}?redirect=${window.location.pathname}`, { replace: true });
        },
      },
    );
  };

  const modifyUser = (data) => {
    setUser((prevVal) => ({ ...prevVal, ...data }));
  };

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      modifyUser,
    }),
    [JSON.stringify(user)],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};