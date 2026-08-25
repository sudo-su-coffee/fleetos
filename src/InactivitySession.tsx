import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useIdleTimeout from './hooks/useIdleTimeout';
import { useAuth } from './hooks/useAuth';
import toast from 'react-hot-toast';

const InactivitySession = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [showWarning, setShowWarning] = useState(false);
  const warningTimeoutRef = useRef<number | null>(null); // Reference for warning timeout

  // Handle user logout
  const handleLogout = useCallback(() => {
    if (!user) return;
    toast.success('You have been logged out due to inactivity', {
      duration: 5000,
    });
    logout();
    navigate('/signin'); // Navigate to the login page
  }, [logout, navigate, user]);

  // Handle showing warning and scheduling logout
  const handleWarning = useCallback(() => {
    setShowWarning(true);
    if (!user) return;
    toast.error('Due to inactivity, you will be logged out in 30 seconds.', {
      duration: 5000,
    });

    // Set a timeout to log out after 30 seconds
    warningTimeoutRef.current = window.setTimeout(() => {
      handleLogout();
    }, 30 * 1000); // Log out after 30 seconds if no action
  }, [handleLogout, user]);

  // Clear the warning timeout and reset the idle timer
  const handleResetWarning = useCallback(() => {
    setShowWarning(false);
    if (warningTimeoutRef.current !== null) {
      window.clearTimeout(warningTimeoutRef.current); // Clear the logout timeout
      warningTimeoutRef.current = null; // Reset the timeout reference
    }
  }, []);

  // Set idle timeout to 2 hours
  useIdleTimeout({ onTimeout: handleWarning, idleTime: 2 * 60 * 60 * 1000 });

  // Reset warning when user becomes active again
  useEffect(() => {
    if (showWarning) {
      const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart', 'touchmove', 'wheel'];
      events.forEach((event) => window.addEventListener(event, handleResetWarning));
      return () => {
        events.forEach((event) => window.removeEventListener(event, handleResetWarning));
      };
    }
  }, [showWarning, handleResetWarning]);

  return null;
};
export default InactivitySession;
