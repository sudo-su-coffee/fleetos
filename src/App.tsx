//@ts-nocheck
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import {
  getFetch,
  httpBatchLink,
  httpLink,
  loggerLink,
  splitLink
} from '@trpc/client';
import 'pdfjs-dist/build/pdf.worker.entry';
import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { pdfjs } from 'react-pdf';
import './App.scss';
import ClarityIntegration from './components/Analytics/clarity';
import { AuthProvider } from './hooks/useAuth';
import InactivitySession from './InactivitySession';
import HomePage from './pages/HomePage';
import './styling/scss/searchBar.scss';
import { trpc } from './utils/trpc';
import moment from "moment";
import '../moment-config'
import { usePageTracking } from './hooks/usePageTracking';
import ga from './components/Analytics/gaInit';
import { autoTracker } from './utils/analytics';


function App() {
  useEffect(() => {
    if (import.meta.env.VITE_ENVIRONMENT !== 'local') {
      ga.initGoogleAnalytics();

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

      // Initialize automatic tracking features
      autoTracker.initializeAll();
    }
  }, []);

  // Use google analytics to track page views
  usePageTracking();

  moment.relativeTimeThreshold("s", 0); 
  // setup for pdf viewer
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.js',
    import.meta.url,
  ).toString();

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            onSuccess: (data: any) => {},
            staleTime: 60000,
            refetchOnWindowFocus: false,
            retry:false
          
          },
          mutations: {
            onSuccess: (data: any) => {},
            onSettled: (data: any) => {},
            onError: (error: any) => {
              const { data } = error;
              let message;
              let isJson = false;
              try {
                message = JSON.parse(data?.message);
                isJson = true;
              } catch (error) {
                message = data?.message;
              }
            },
          },
        },
      }),
  );

  const [batchedTrpcClient] = useState(() =>
    trpc.createClient({
      links: [
        loggerLink(),
        splitLink({
          condition(op) {
            // check for context property `skipBatch`
            return op.context.skipBatch === true;
          },
          // when condition is true, use normal request
          true: httpLink({
            url: `${import.meta.env.VITE_API_URL}`,
            fetch: async (input, init = {}) => {
              const fetch = getFetch();
              //  console.log("init fetch", init);
              init.headers = {
                ...(init.headers ?? {}),

                Authorization:
                  import.meta.env.VITE_ENVIRONMENT === 'local'
                    ? `Bearer ${import.meta.env.VITE_LOCAL_AUTH_TOKEN}`
                    : undefined,
              };
              return fetch(input, {
                credentials: 'include',
                ...init,

              });
            },
            retries: 0,
          }),
          // when condition is false, use batching
          false: httpBatchLink({
            url: `${import.meta.env.VITE_API_URL}`,
            fetch: async (input, init = {}) => {
              const fetch = getFetch();
              //  console.log("init fetch", init);
              init.headers = {
                ...(init.headers ?? {}),
                Authorization:
                  import.meta.env.VITE_ENVIRONMENT === 'local'
                    ? `Bearer ${import.meta.env.VITE_LOCAL_AUTH_TOKEN}`
                    : undefined,
              }
              return fetch(input, {
                credentials: 'include',
                ...init,
              });
            },
            retries: 0,
          }),
        }),
      ],
    }),
  );

  // theme for material ui
  const theme = createTheme({
    typography: {
      allVariants: {
        fontFamily: '"DM Sans", sans-serif',
        fontSize: 14,
      },
    },
  });

  return (
    <trpc.Provider client={batchedTrpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ThemeProvider theme={theme}>
            <div className="App">
              <ClarityIntegration />
              <HomePage />
              <Toaster
                position="bottom-center"
                toastOptions={{
                  style: {
                    borderRadius: '10px',
                    background: '#333',
                    color: '#fff',
                  },
                }}
                reverseOrder={true}
              />
              <InactivitySession />
            </div>
            <ReactQueryDevtools initialIsOpen={false} />
          </ThemeProvider>
        </AuthProvider>
      </QueryClientProvider>
    </trpc.Provider>
  );
}

export default App;
