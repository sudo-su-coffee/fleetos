import { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import PublicRoute from '../components/RouteWithLoader';
import PrivateRouteWithSidebar from '../components/RouteWithSidebar';
import Preloader from '../components/Preloader';
import { RouteAccessCheck } from '../components/RouteAccessCheck';

/**
 * @date 01-10-2025
 * @description
 * Application routes
 *
 * @author Nikhil Thakur
 */
import { IRoute, OTHER_ROUTES, PROTECTED_ROUTES, PUBLIC_ROUTES } from '../AppRoutes';

/**
 * @date 01-10-2025
 * @description
 * Routes element expects React.Node element, can't pass lazy loaded component directly
 *
 * @author Nikhil Thakur
 */
const ReactElement = ({ Element, props = {} }) => <Element {...props} />;

const HomePage = () => {
  return (
    <Suspense fallback={<Preloader show />}>
      <Routes>
        <Route path="/" element={<PublicRoute />}>
          <Route path="/" element={<Navigate to={PROTECTED_ROUTES.Dashboard.path} replace />} />
          {Object.entries(PUBLIC_ROUTES || {})?.map(([, route]: [string, IRoute]) => (
            <Route
              key={route.path}
              path={route.path}
              element={<ReactElement Element={route.element} props={route.props} />}
            />
          ))}
          {Object.entries(OTHER_ROUTES || {})?.map(([, route]: [string, IRoute]) => (
            <Route
              key={route.path}
              path={route.path}
              element={<ReactElement Element={route.element} props={route.props} />}
            />
          ))}
        </Route>

        <Route path="/v1" element={<PrivateRouteWithSidebar />}>
          {Object.entries(PROTECTED_ROUTES || {})?.map(([, route]: [string, IRoute]) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <RouteAccessCheck
                  accessCheck={route.accessCheck}
                  nestedAccessCheck={route.nestedAccessCheck}
                  extraAccessCheck={route.extraAccessCheck}
                  Element={route.element}
                />
              }
            />
          ))}
        </Route>
        <Route path="*" element={<Navigate to={OTHER_ROUTES.NotFound.path} replace />} />
      </Routes>
    </Suspense>
  );
};

export default HomePage;
