import { axiosService, nestService } from './axios';

interface Vehicle {
  model_id?: string;
  manufacturer_name?: string;
  model_name?: string;
}

interface VehicleModel {
  value: string;
  label: string;
}

const keysWithConditions = [
  { key: 'vehicle_category', condition: (value: any) => Array.isArray(value) && value.length > 0 },
  { key: 'model_ids', condition: (value: any) => Array.isArray(value) && value.length > 0 },
  { key: 'city', condition: (value: any) => Array.isArray(value) && value.length > 0 },
  { key: 'fleet_req_id', condition: (value: any) => Array.isArray(value) && value.length > 0 },
  { key: 'sortField', condition: (value: any) => Array.isArray(value) && value.length > 0 },
  { key: 'cust_id' },
  { key: 'limit' },
  { key: 'page_no' },
  { key: 'start_date' },
  { key: 'search_query' },
  { key: 'end_date' }, // Map `end_data` to `end_date`
];

export const getVehicleModels = (modelData: any): VehicleModel[] => {
  const vehicleData = modelData?.data?.data as Vehicle[] | undefined;

  // Early exit if no vehicle data
  if (!vehicleData) {
    return [];
  }

  return vehicleData.reduce<VehicleModel[]>((models, vehicle) => {
    const { model_id, manufacturer_name = '', model_name } = vehicle;

    // Check if model_id and model_name are present
    if (model_id && model_name) {
      const model = {
        value: model_id,
        label: `${model_name} (${manufacturer_name})`.trim(),
      };
      models.push(model);
    }

    return models;
  }, []);
};

export const getDeviceVehicleData = async (byId: boolean = false) => {
  try {
    const response = await axiosService.get('iot/get-device-types');
    const data = response?.data?.data || [];
    const deviceData = data.map((item: { vehicleName: string; deviceType: string,device_id:number }) => ({
      value: byId ? item?.device_id : item?.deviceType,
      label: item?.vehicleName ? `${item?.deviceType} - ${item?.vehicleName}` : item?.deviceType,
    }));
    return deviceData;
  } catch (error) {
    return [];
  }
};

function buildFilterDataUrl(baseUrl: string, filterData: any) {
  // Use URLSearchParams to construct the query string
  const params = new URLSearchParams();

  // Iterate through the filterData object
  Object.keys(filterData).forEach((key) => {
    const value = filterData[key];
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, value);
    }
  });

  // Combine the base URL with the query string
  return `${baseUrl}?${params.toString()}`;
}

export const getFilterVehicleReport = async (filterData: any) => {
  try {
    const baseUrl = '/vehicle/customer-reports';

    // Build the query string dynamically
    const filterUrl = keysWithConditions
      .map(({ key, condition }) => {
        const value = filterData[key];
        if (condition) {
          // Apply the custom condition for array or specific checks
          return condition(value) ? `${key}=${Array.isArray(value) ? value.join(',') : value}` : '';
        }
        // Default check for non-empty values
        return value ? `${key}=${value}` : '';
      })
      .filter(Boolean) // Remove empty query parts
      .join('&');

    const finalUrl = `${baseUrl}?${filterUrl}`;
    // const filterDataUrl = buildFilterDataUrl(baseUrl, filterData)
    const res = await nestService.get(finalUrl);
    return res;
  } catch (error) {
    console.log('getFilterVehicleReport', error);
  }
};

export const getVehicleReport = async (data: any) => {
  try {
    const baseUrl = '/vehicle/customer-reports/download';

    // Build the query string dynamically
    const filterUrl = keysWithConditions
      .map(({ key, condition }) => {
        const value = data[key];
        if (condition) {
          // Apply the custom condition for array or specific checks
          return condition(value) ? `${key}=${Array.isArray(value) ? value.join(',') : value}` : '';
        }
        // Default check for non-empty values
        return value ? `${key}=${value}` : '';
      })
      .filter(Boolean) // Remove empty query parts
      .join('&');

    const finalUrl = `${baseUrl}?${filterUrl}`;

    const res = await nestService.get(finalUrl);
    return res;
  } catch (error) {
    console.log('getVehicleReport', error);
  }
};
