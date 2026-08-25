import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ga from '../components/Analytics/gaInit';

/**
 * Hook to track page views on route changes
 */
export const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    if (import.meta.env.VITE_ENVIRONMENT === 'local') return;

    // Track page view on route change
    const pagePath = location.pathname + location.search;
    const pageTitle = document.title;

    const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const userData = JSON.parse(storedUser);
          if (userData?.admin_id) {
            ga.setUserId(userData.admin_id);
            ga.setUserIdentificationId(userData.admin_id);
          }
        } catch (error) {
          console.error('Error parsing stored user:', error);
        }
      }
    
    ga.trackPageView(pageTitle, pagePath);
  }, [location]);
};