import { useEffect, useRef, useCallback } from 'react';

// Define the types for the props
interface UseIdleTimeoutProps {
  onTimeout: () => void; // Function to call on timeout
  idleTime?: number; // Idle time in milliseconds (default to 50 seconds)
}

const useIdleTimeout = ({ onTimeout, idleTime = 30 * 60 * 1000 }: UseIdleTimeoutProps): void => {
  const timeoutRef = useRef<number | null>(null); // Reference to timeout ID
  const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart', 'touchmove', 'wheel']; // Events to listen for user activity

  // Function to reset the timer
  const resetTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(onTimeout, idleTime); // Set timeout for inactivity
    // Store the current time in localStorage to detect activity in other tabs
    localStorage.setItem('lastActivity', String(Date.now()));
  }, [idleTime, onTimeout]);

  useEffect(() => {
    // Add event listeners to reset the timer on user activity
    events.forEach(event => window.addEventListener(event, resetTimer));

    // Initialize the timer
    resetTimer();

    // Add storage event listener to handle activity in other tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'lastActivity') {
        // If the activity is detected from another tab, reset the timer
        resetTimer();
      }
    };
    window.addEventListener('storage', handleStorageChange);

    // Cleanup function to remove event listeners and clear the timer
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      events.forEach(event => window.removeEventListener(event, resetTimer));
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [resetTimer, events]);

  return;
};

export default useIdleTimeout;