import { lazy } from 'react';

import CircularLoader from './CircularLoader/CircularLoader';
import { usePermissions } from '../hooks/usePermissions';
import { useAuth } from '../hooks/useAuth';
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

export const RouteAccessCheck = ({
  accessCheck,
  nestedAccessCheck,
  extraAccessCheck,
  Element,
}: IRouteAccessCheckProps) => {
  const { user } = useAuth();
  const { getPermissions, isAccessible, isAccessibleNested, roleName, moduleList } = usePermissions();

  const ElementWithProps = (
    <Element getPermissions={getPermissions} isAccessible={isAccessible} roleName={roleName} />
  );

  /**
   * IMPORTANT
   * ----------
   * ORDER OF ALL THE BELOW IF CONDITIONS IS VERY IMPORTANT, DO NOT CHANGE IT
   */
  if (moduleList?.isLoading || moduleList?.isFetching) {
    return <CircularLoader />;
  }

  /**
   * @description
   * Extra access check is used to override default permissions, for the specified emailIds
   * If extraAccessCheck function is provided, and the function returns true, then render the element directly
   */
  if (extraAccessCheck?.(user)) {
    return ElementWithProps;
  }

  if (accessCheck && isAccessible(accessCheck)) {
    return ElementWithProps;
  }

  if (nestedAccessCheck && isAccessibleNested(nestedAccessCheck[0], nestedAccessCheck[1])) {
    return ElementWithProps;
  }

  if (!accessCheck && !nestedAccessCheck && !extraAccessCheck) {
    return ElementWithProps;
  }

  return <NotFound />;
};

interface IElementProps {
  getPermissions: (moduleName: string) => string[];
  isAccessible: (moduleName: string) => boolean;
  roleName: string;
}

interface IRouteAccessCheckProps {
  accessCheck?: string;
  nestedAccessCheck?: [string, string];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extraAccessCheck?: (user: any) => boolean;
  Element: React.LazyExoticComponent<
    ({ getPermissions, isAccessible, roleName }: IElementProps) => JSX.Element
  >;
}
