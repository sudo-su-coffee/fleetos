import { useEffect, useState } from 'react';
import { SUPERSET_MODULES } from '../pages/ControlRoom/FleetOS/FleetOSAdminDetail/constants/supersetPermissions';
import { Module } from '../utils/redux/api/interfaces/api_interface';
import { useGetAccessJSONMutation, useGetAdminLegacyPermissionAndRoleMutation } from '../utils/redux/api/modules/uam';
import { useAuth } from './useAuth';

interface UsePermissionsReturn {
  getPermissions: (moduleName: string) => string[];
  isAccessible: (moduleName: string) => boolean;
  isAccessibleNested: (moduleName: string, nestedModuleName: string) => boolean | null;
  roleName: string;
  moduleList: {
    data?: {
      modules: Module[];
      role_name: string;
    };
    isLoading: boolean;
    isFetching: boolean;
  };
}

export const usePermissions = (): UsePermissionsReturn => {
  const { user } = useAuth();
  const [getAccessJSON] = useGetAccessJSONMutation();
  const [getLegacyPermissions] = useGetAdminLegacyPermissionAndRoleMutation();
  const [moduleList, setModuleList] = useState<{
    data?: {
      modules: Module[];
      role_name: string;
    };
    isLoading: boolean;
    isFetching: boolean;
  }>({
    isLoading: true,
    isFetching: true,
  });

  useEffect(() => {
    const fetchPermissions = async () => {
      if (!user?.email) return;

      try {
        // First try to get UAM permissions
        const uamResponse = await getAccessJSON({ email: user.email }).unwrap();
        const fleetOSPlatform = uamResponse.data.modules.access_control.platforms.fleetOS;

        // Case 1 & 2: If uam_type doesn't exist or is "legacy", use legacy permissions
        if (!fleetOSPlatform?.uam_type || fleetOSPlatform.uam_type === 'legacy') {
          const legacyResponse = await getLegacyPermissions(user.email).unwrap();
          setModuleList({
            data: {
              modules: legacyResponse.data.roles[0].modules,
              role_name: legacyResponse.data.roles[0].role_name,
            },
            isLoading: false,
            isFetching: false,
          });
          return;
        }



        // Case 3: If uam_type is "new", use the new UAM system
        if (fleetOSPlatform.uam_type === 'new' && fleetOSPlatform.modules) {
          const modules = fleetOSPlatform.modules;
      
          // Convert the fleetOS modules to the expected format using SUPERSET_MODULES
          const convertedModules = SUPERSET_MODULES.map((supersetModule) => {
            // Check if the module exists in fleetOS permissions
            const moduleKey = Object.keys(modules).find(
              (key) => key === supersetModule.module_code
            );
            
            // Get the module access - if module exists in permissions, use its value, otherwise false
            const moduleAccess = moduleKey && modules[moduleKey];
  
            
            return {
              ...supersetModule,
              accessible: moduleAccess,
              permissions: supersetModule.permissions.map((permission) => {
                
                const permissionKey = Object.keys(modules).find(
                  (key) => key === permission.code_name
                );
                
                const permissionAccess = permissionKey ? modules[permissionKey] : moduleAccess;
                
                return {
                  ...permission,
                  accessible: permissionAccess,
                };
              }),
            };
          });

          setModuleList({
            data: {
              modules: convertedModules as Module[],
              role_name: 'UAM Role', // Default role name for UAM system
            },
            isLoading: false,
            isFetching: false,
          });
          return;
        }
      } catch (error) {
        console.error('Error fetching permissions:', error);
        // On error, try to fall back to legacy permissions
        try {
          const legacyResponse = await getLegacyPermissions(user.email).unwrap();
          setModuleList({
            data: {
              modules: legacyResponse.data.roles[0].modules,
              role_name: legacyResponse.data.roles[0].role_name,
            },
            isLoading: false,
            isFetching: false,
          });
        } catch (fallbackError) {
          console.error('Error fetching legacy permissions:', fallbackError);
          setModuleList({
            isLoading: false,
            isFetching: false,
          });
        }
      }
    };

    fetchPermissions();
  }, [user?.email, getAccessJSON, getLegacyPermissions]);

  const getPermissions = (moduleName: string): string[] => {
    if (!moduleList.data?.modules) return [];
    
    const moduleData = moduleList.data.modules.find((module) => module.module_name === moduleName);
    if (!moduleData?.accessible) return []; // If module is not accessible, return empty permissions
    
    return moduleData.permissions
      .filter((permission) => permission.accessible)
      .map((permission) => permission.permission_name);
  };

  const isAccessible = (moduleName: string): boolean => {
    if (!moduleList.data?.modules) return false;
    
    const module = moduleList.data.modules.find((module) => module.module_name === moduleName);
    return module?.accessible ?? false;
  };

  const isAccessibleNested = (moduleName: string, nestedModuleName: string): boolean | null => {
    if (!moduleList.data?.modules) return null;
    
    const module = moduleList?.data?.modules?.find((module) => module.module_name === moduleName);

    const nestedPermission = module?.permissions.find(
      (permission) => permission.permission_name === nestedModuleName
    );
    return nestedPermission?.accessible ?? null;
  };

  return {
    getPermissions,
    isAccessible,
    isAccessibleNested,
    roleName: moduleList.data?.role_name ?? '',
    moduleList,
  };
}; 