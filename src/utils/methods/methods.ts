import excelJS from 'exceljs';
import readXlsxFile from 'read-excel-file';

import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import moment from 'moment';
import toast from 'react-hot-toast';
import ga, { EventData } from '../../components/Analytics/gaInit';
import axiosApi, { axiosService } from '../api/axios';

export const handleFileSelected = async (file: File[], requireDataObject: string[] = []) => {
  if (!file || !file[0]) {
    throw new Error('No file provided');
  }

  try {
    const rows = await readXlsxFile(file[0]);
    const workbook = new excelJS.Workbook();
    const worksheet = workbook.addWorksheet('Data');

    const headers = rows[0];
    const excelHeaderRow = worksheet.addRow(headers);

    headers.forEach((_, index) => {
      worksheet.getColumn(index + 1).width = 30;
    });

    const jsonData: any[] = [];
    let hasErrors = false;
    //    if( rows.splice(1).length <= 0) {
    //     return rows.splice(1)
    //    }

    rows.slice(1).forEach((row) => {
      const obj = {};
      row.forEach((cell, index) => {
        const key = headers[index];
        obj[key] = cell;
      });
      jsonData.push(obj);
    });

    const requiredFields = new Set(requireDataObject);

    excelHeaderRow.eachCell((cell, colNumber) => {
      const columnName = headers[colNumber - 1];
      const isRequired = requiredFields.has(columnName);
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: isRequired ? 'FFFF0000' : 'FFcadff4' },
      };
      cell.font = { bold: true };
    });

    jsonData.forEach((data, rowIndex) => {
      const row = worksheet.addRow(Object.values(data));
      Object.keys(data).forEach((key, colIndex) => {
        if (requiredFields.has(key) && data[key] === null) {
          hasErrors = true;
          const cell = row.getCell(colIndex + 1);
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFFF0000' },
          };
          cell.note = {
            texts: [{ text: 'Required' }],
          };
        }
      });
    });

    if (hasErrors) {
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      saveAs(blob, 'ErrorFile.xlsx');
      return false;
    }

    return jsonData.length > 0 ? { jsonData } : null;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const errorFileGenerator = async (
  data: [],
  dataMap: any,
  schema: any,
  requiredData: any,
  key: string[],
  errorFileName: string = 'ErrorFile.xlsx',
) => {
  const workbook = new Workbook();

  if (data) {
    const worksheet = workbook.addWorksheet('Data');
    worksheet.columns = schema.map((column: any) => ({
      header: column.column,
      key: dataMap[column.column],
      width: 30,
    }));

    worksheet.columns.forEach((column: any) => {
      column.worksheet?.getColumn(column.key)?.eachCell({ includeEmpty: true }, (cell: any) => {
        if ([...requiredData].includes(column.key)) {
          // Apply red background for Required columns
          cell.style = {
            fill: {
              type: 'pattern',
              pattern: 'solid',
              fgColor: { argb: 'FFFF0000' }, // Red color
            },
          };
          cell.font = {
            color: { argb: 'FF000000' },
            bold: true, // Black color
          };
        } else {
          // Apply different background for other columns
          cell.style = {
            fill: {
              type: 'pattern',
              pattern: 'solid',
              fgColor: { argb: 'FFcadff4' },
            },
          };
          cell.font = {
            color: { argb: 'FF000000' },
            bold: true, // Black color
          };
        }
      });
    });

    data.forEach((row: any) => {
      const rowData: any = {
        // chassis_no: row.chassis_no,
        // imei: row.imei,
      };
      key.forEach((key) => {
        rowData[key] = row[key];
      });

      worksheet.addRow(rowData).commit();
    });
  }

  if (data.length !== 0) {
    const buffer = await workbook.xlsx.writeBuffer();
    const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    const fileExtension = '.xlsx';

    // Create a Blob object containing the Excel file data
    const blob = new Blob([buffer], { type: fileType });

    // Trigger download of the Excel file with a specified name
    saveAs(blob, errorFileName + fileExtension);

    // toast.error("Please Check Error Sheet!");
    // onClose();
    return true;
  }
};

/**
 * Downloads an Excel sample file from the server.
 *
 * @param {string} fileName - The name of the file to download.
 * @return {Promise<boolean>} - A Promise that resolves to true if the file was downloaded successfully, or false if there was an error.
 */
export const downloadExcelSample = async (fileName: string): Promise<boolean> => {
  try {
    const payload = { '0': { fileName } };
    const { data } = await axiosApi.post('vehicle.downloadTemplate?batch=1', payload);

    const fileUrl = data?.[0]?.result?.data?.url;
    if (fileUrl) {
      toast.success('Downloaded Successfully');
      window.open(fileUrl, '_blank');
      return true;
    } else {
      toast.error('File URL not found in response.');
      return false;
    }
  } catch {
    toast.error('Something went wrong');
    return false;
  }
};

/**
 * Retrieves summary data from the server based on the provided payload.
 *
 * @param {any} payload - The data to be sent in the POST request.
 * @return {any[]} The summary data received from the server, or an empty array if the request fails.
 */
export const getSummaryData = async (payload: any) => {
  try {
    const { data } = await axiosService.post('delivery-challan/connection-details', payload);
    if (data?.data) {
      return data?.data;
    }
    return {};
  } catch {
    return {};
  }
};
export const exportToExcel = (exportedData: any, name: string) => {
  const keys = exportedData?.length > 0 ? Object.keys(exportedData[0]) : [];
  if (keys.length === 0) {
    return;
  }
  const workbook = new Workbook();
  const worksheet = workbook.addWorksheet('Sheet1');
  const headerRow = worksheet.addRow(keys);
  headerRow.font = { bold: true };
  exportedData.forEach((item: any) => {
    const rowValues = keys.map((key) => item[key]);
    worksheet.addRow(rowValues);
  });
  const fileName = name ?? 'download.xlsx';
  workbook.xlsx.writeBuffer().then((buffer) => {
    saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName);
  });
};

export const isEmailMatching = (email: string, allowedEmails: string[]): boolean =>
  allowedEmails?.some((allowedEmail) => email.includes(allowedEmail));

// convert base64 to desire format to show an preview

export const Base64Preview = (type: string, base64Data: any) => {
  return `data:application/${type};base64,${base64Data.trim()}`;
};

/**
 * Tracking the google analytics
 * @param {Object} args - Contain the options for tracking
 * @param {string} [args.category="dco-onboarding"] - The category name
 * @param {string} [args.eventName="dco-onboarding-click"] - The event name
 * @param {string} [args.label] - The label name
 * @param {Object} [args.data] - The event data
 */
export const trackingGA = (args: {
  category?: string;
  eventName?: string;
  label?: string;
  data?: EventData;
}) => {
  const { category = 'dco-onboarding', eventName = 'dco-onboarding-click', label, data } = args;

  ga.trackGoogleAnalyticsEventObject({
    category,
    eventName,
    label,
    data,
  });
};
/**
 * Clear all cookies by setting expiration date to 1970
 *
 * This function splits the document.cookie by "; " and then loop through each cookie
 * and set its expiration date to 1970. This will cause the cookie to be deleted.
 *
 * This function does not return anything.
 */
export const clearCookies = () => {
  const cookies = document.cookie.split('; ');
  for (const cookie of cookies) {
    const eqPos = cookie.indexOf('=');
    const name = eqPos > -1 ? cookie.substring(0, eqPos) : cookie;
    document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
  }
};

/**
 * Builds a query string from an object of filters.
 *
 * The function takes an object where the keys represent filter names and the values
 * represent filter values. It then constructs a query string with appropriate filters.
 *
 * - If the filter value is an array, it will append multiple query parameters for each array element.
 * - If the value is a string or a number, it adds it as a single query parameter.
 * - If the value is a boolean, it adds the boolean flag to the query.
 *
 * @param {Object} filters - An object containing key-value pairs to be converted into query parameters.
 * @param {string|string[]|boolean} filters.key - The filter key, where the value can be a string, an array of strings, or a boolean.
 *
 * @returns {string} - A query string with all the filters concatenated.
 *
 * @example
 * // Example usage:
 * const filters = {
 *   category: "books",
 *   tags: ["fiction", "novel"],
 *   available: true,
 * };
 * const queryString = buildFilters(filters);
 * console.log(queryString); // Output: "&category=books&tags=fiction&tags=novel&available=true"
 */
export const buildFilters = (filters: any): string => {
  let filterString: string = '';

  Object.entries(filters).map(([key, value]: [key: string, value: any]) => {
    if (Array.isArray(value) && value.length) {
      let multiFilterString = '';
      value.forEach((val: any) => {
        if (typeof val === 'string') {
          multiFilterString += `&${key}=${val}`;
        } else if (typeof val === 'object' && Object.keys(val).includes('value')) {
          multiFilterString += `&${key}=${val?.value}`;
        }
      });
      filterString += multiFilterString;
    } else if (
      (value && value.length) ||
      typeof value === 'boolean' ||
      typeof value === 'number' ||
      typeof value === 'string'
    ) {
      filterString += `&${key}=${value}`;
    } else if (value && typeof value === 'object' && Object.keys(value)?.includes('value')) {
      filterString += `&${key}=${value?.value}`;
    }
  });

  return filterString;
};

export const getUrlParams = () => {
  const searchParams = new URLSearchParams(window.location.search);
  const params: Record<string, any> = {};

  searchParams.forEach((value, key) => {
    try {
      params[key] = JSON.parse(value);
    } catch {
      params[key] = value;
    }
  });

  return params;
};

export const setUrlParams = (filters: Record<string, any>) => {
  const searchParams = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      searchParams.set(key, JSON.stringify(value));
    }
  });

  const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
  window.history.pushState({}, '', newUrl);
};

// utils/queryParams.ts

type QueryParams = Record<string, any>;
export const parseJSONQueryParams = (search: string): QueryParams => {
  const searchParams = new URLSearchParams(search);
  const parsedParams: QueryParams = {};

  Array.from(searchParams.entries()).forEach(([key, value]) => {
    try {
      parsedParams[key] = JSON.parse(value);
    } catch {
      parsedParams[key] = value;
    }
  });

  return parsedParams;
};

export const buildJSONQueryString = (params: QueryParams): string => {
  return Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(JSON.stringify(value))}`)
    .join('&');
};

export const ALLOWED_RRR_EMAILS = import.meta.env.VITE_RRR_PERMISSION?.split(',') as string[];
export const cleanFilterString = (filterString: string) => {
  // Remove the leading & if present
  const cleanString = filterString.startsWith('&') ? filterString.substring(1) : filterString;

  // Parse the string into URLSearchParams
  const params = new URLSearchParams(cleanString);

  // Remove the specified parameters
  params.delete('actual_audit_start_date');
  params.delete('actual_audit_end_date');

  // Convert back to string and add leading & if there are parameters
  const result = params.toString();
  return result ? `&${result}` : '';
};

/**
 * Calculates the progress percentage of a lease period based on start and end dates
 *
 * @param startDateStr - The lease start date in DD/MM/YYYY format
 * @param endDateStr - The lease end date in DD/MM/YYYY format
 * @returns A number between 0-100 representing the percentage of lease period completed
 *
 * The function:
 * - Returns 0 if dates are invalid/missing or if current date is before start date
 * - Returns 100 if current date is after end date
 * - Otherwise calculates percentage based on days elapsed vs total days
 */
export const getLeaseProgressPercentage = (
  startDateStr: string | undefined | null,
  endDateStr: string | undefined | null,
): number => {
  if (!startDateStr || !endDateStr) {
    console.log('Missing start or end date');
    return 0;
  }

  const startDate = moment(startDateStr, 'DD/MM/YYYY').startOf('day');
  const endDate = moment(endDateStr, 'DD/MM/YYYY').endOf('day');
  const today = moment().startOf('day');

  if (!startDate.isValid() || !endDate.isValid()) {
    return 0;
  }

  if (today.isSameOrBefore(startDate)) {
    return 0;
  }

  if (today.isSameOrAfter(endDate)) {
    return 100;
  }

  const totalDays = endDate.diff(startDate, 'days');
  const passedDays = today.diff(startDate, 'days');
  const percentage = (passedDays / totalDays) * 100;

  return Math.round(percentage);
};

/**
 * Formats a number into a localized currency string.
 * @param amount - The numeric value to format.
 * @param currencyCode - The ISO 4217 currency code (e.g., 'USD', 'INR', 'EUR').
 * @param locale - The locale code (e.g., 'en-IN', 'en-US', 'de-DE'). Defaults to 'en-US'.
 * @returns A string formatted as currency.
 */
type CurrencyCode = 'INR';

export const formatCurrency = (
  amount: number,
  currencyCode: CurrencyCode,
  locale: string = 'en-IN',
  minimumFractionDigits: number = 0,
  maximumFractionDigits: number = 0,
): string => {
  // For INR currency, force hi-IN locale for proper formatting
  const formattingLocale = currencyCode === 'INR' ? 'hi-IN' : locale;

  return new Intl.NumberFormat(formattingLocale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: minimumFractionDigits,
    maximumFractionDigits: maximumFractionDigits,
  }).format(amount);
};


export const buildCleanQueryString = (data: Record<string, any>): string => {
  const cleanedData = Object.entries(data).reduce((acc, [key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      !(typeof value === 'string' && value.trim() === '') &&
      !(Array.isArray(value) && value.length === 0)
    ) {
      acc[key] = Array.isArray(value) ? value.join(',') : String(value).trim();
    }
    return acc;
  }, {} as Record<string, string>);

  return new URLSearchParams(cleanedData).toString();
};
// Use to get json data
export function createUploadData<T extends object>(
  data: any,
  mapping: Record<string, string>
): T[] {
  const uploadedData: T[] = [];
  data?.jsonData?.forEach((item: any) => {
    const mappedItem: any = {};
    Object.entries(mapping).forEach(([outputKey, inputKey]) => {
      mappedItem[outputKey] = item[inputKey]?.toString() || '';
    });
    uploadedData.push(mappedItem);
  });
  return uploadedData;
}


/**
 * Returns the normalized vehicle category ("2W", "3W", or "4W") based on the input string.
 * @param vehicleCategory - The input vehicle category string to check.
 * @returns {string} - "2W", "3W", "4W", or an empty string if no match is found.
 * @owner @shailesh-alt-mobility
 */
export const getVehicleCategory = (vehicleCategory: string) => {
  if (!vehicleCategory) return '';
  // Check for 2-wheeler categories
  if (
    vehicleCategory.includes("2W_low") ||
    vehicleCategory.includes("2W_high") ||
    vehicleCategory.includes("TWO_low") ||
    vehicleCategory.includes("TWO_high")
  ) {
    return "2W";
  }
  // Check for 3-wheeler categories
  else if (
    vehicleCategory.includes("L5N") ||
    vehicleCategory.includes("L7") ||
    vehicleCategory.includes("THREE")
  ) {
    return "3W";
  }
  // Check for 4-wheeler categories
  else if (
    vehicleCategory.includes("4W") ||
    vehicleCategory.includes("N1") ||
    vehicleCategory.includes("4W_Cargo") ||
    vehicleCategory.includes("FOUR") ||
    vehicleCategory.includes("Four_Wheeler")
  ) {
    return "4W";
  }
};

export const capitalizeFirstLetter = (text: string): string => {
  if (!text) return '';
  return text.toLowerCase().replace(/^./, (char) => char.toUpperCase());
};

/**
 * Transforms uploaded vehicle list data into a normalized array of vehicle objects for bulk upload.
 * 
 * This function expects an object with a `jsonData` property, which should be an array of records
 * (typically parsed from an Excel or CSV file). It extracts the "Chassis No" field from each record,
 * converts it to a string (if present and not an object), and returns an array of objects with a `vehicle_id` property.
 * Records without a valid "Chassis No" are filtered out.
 * 
 * @param data - An object containing a `jsonData` array of records.
 * @returns An array of objects, each with a `vehicle_id` string property.
 * 
 * @owner @shailesh-alt-mobility
 * @example
 * const input = {
 *   jsonData: [
 *     { "Chassis No": "ABC123" },
 *     { "Chassis No": 456 },
 *     { "Chassis No": null },
 *     { "Chassis No": {} }
 *   ]
 * };
 * // Returns: [{ vehicle_id: "ABC123" }, { vehicle_id: "456" }]
 */
export const createUploadDataForBulkUpload = (
  data: { jsonData: Record<string, unknown>[] }
): { vehicle_id: string }[] => {
  if(data?.jsonData?.length === 0){
    return [];
  }
  return (
    data?.jsonData
      ?.map((item) => ({
        vehicle_id:
          item['Chassis No'] != null && typeof item['Chassis No'] !== 'object'
            ? String(item['Chassis No'])
            : '',
      }))
      .filter((item) => item.vehicle_id !== '') || []
  );
};


/**
 * Parses an address string to extract city, state, and pincode.
 *
 * This function assumes:
 * - The address contains a 6-digit Indian pincode (if available).
 * - The city is the second last comma-separated part (before state).
 * - The state is the last comma-separated part before the pincode.
 *
 * Empty strings and whitespace-only segments are ignored in parsing.
 *
 * @param {string} address - The full address string to parse.
 * 
 * @returns {{ city: string, state: string, pincode: string }} 
 * An object containing:
 * - `city`: The extracted city name (or empty string if not found).
 * - `state`: The extracted state name (or empty string if not found).
 * - `pincode`: The extracted 6-digit pincode (or empty string if not found).
 *
 * @example
 * parseAddress("Tower A, GF-02, Global Business Park, MG Road, Gurgaon, Haryana 122002");
 * // Returns: { city: "Gurgaon", state: "Haryana", pincode: "122002" }
 *
 * @example
 * parseAddress("");
 * // Returns: { city: "", state: "", pincode: "" }
 */
export const parseAddress = (address: string)=> {
  if (!address) return { city: "", state: "", pinCode: "",locality:'',restOfAddress:'' };
  
  const pincodeMatch = address.match(/\b\d{6}\b/);
  const pinCode = pincodeMatch ? pincodeMatch[0] : "";

  // Remove pincode from address for further parsing
  const addressWithoutPincode = pinCode 
    ? address.replace(pinCode, "").trim() 
    : address;

  // Split by commas to get chunks
  const parts = addressWithoutPincode.split(",").map(p => p.trim());
  const removeEmptyPartData = parts.filter(item => item && item.trim() !== "");

  // Assume: last part before pincode = city
  const state = removeEmptyPartData[removeEmptyPartData.length - 1] || "";

  // Assume: second last part = road/area
  const city = removeEmptyPartData.length > 1 ? removeEmptyPartData[removeEmptyPartData.length - 2] : "";
  const locality  = removeEmptyPartData.length > 1 ? removeEmptyPartData[removeEmptyPartData.length - 3] : "";
  let houseNo = removeEmptyPartData.slice(0,3)
  let restOfAddress = houseNo.join(', ')


  return { city, state, pinCode, locality,restOfAddress};
}

export const cleanMobileNumber = (number) => {
  // Check if the input is valid
  if (typeof number !== 'string' && typeof number !== 'number') {
    return '';
  }

  // Convert number to string and trim whitespace
  const str = String(number).trim();

  // Remove +91 or 91 prefix (with optional space or dash)
  return str.replace(/^(\+91|91)[\s-]?/, '');
}

export const dataDecoder = (data) => {
  if(!data) return 'Please Try again'
  const textDecoder = new TextDecoder();
  const jsonString = textDecoder.decode(data);
  return JSON.parse(jsonString);

}
/**
 * Truncates a string to a specified maximum length and appends an ellipsis (`...`) if the text exceeds that length.
 *
 * @param {number} maxLength - The maximum number of characters to keep before truncating.
 * @param {string} text - The input string to truncate.
 * @returns {string} The truncated string with an ellipsis if it was longer than `maxLength`, otherwise the original string.
 *
 * @example
 * eclipseText(5, "Hello, world!"); // Returns "Hello..."
 * eclipseText(20, "Short text");   // Returns "Short text"
 */
export const eclipseText = (maxLength: number, text: string) => {
  const isLong = text.length > maxLength;
  const eclipseTextData = isLong ? text.slice(0, maxLength) + '...' : text;
  return eclipseTextData
}

export const  parseLabel = (label: string) => {
  const match = label.match(/\(([^)]+)\)/);
  const unit = match ? match[1] : "";

  const cleanLabel = label.replace(/\s*\([^)]*\)/, "").trim();

  return { label: cleanLabel, unit };
}
export const formatTimeAgo = (seconds: number) => {
  return moment().subtract(seconds, "seconds");
};
export const formatDuration = (seconds: number) => {
  const d = moment.duration(seconds, "seconds");

  if (seconds < 60) return `${seconds} sec`;

  const mins = d.asMinutes();
  if (mins < 60) return `${Math.floor(mins)} min`;

  const hours = d.asHours();
  if (hours < 24) return `${Math.floor(hours)} hr`;

  const days = d.asDays();
  if (days < 30) return `${Math.floor(days)} day`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month`;

  const years = Math.floor(months / 12);
  return `${years} yr`;
};
