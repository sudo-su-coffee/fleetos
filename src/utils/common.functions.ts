import moment from 'moment';
import toast from 'react-hot-toast';
import { Workbook } from 'exceljs';
import saveAs from 'file-saver';

/**
 * Utility function to clean filters by removing null, undefined, empty strings, and empty arrays
 * @param filters - The filters object to clean
 * @returns Cleaned filters object with only valid values
 */
export const cleanFilters = <T extends Record<string, any>>(filters: T): Partial<T> => {
  const cleaned: Partial<T> = {};

  Object.entries(filters).forEach(([key, value]) => {
    // Skip null, undefined, empty strings, and empty arrays
    if (
      value !== null &&
      value !== undefined &&
      value !== '' &&
      !(Array.isArray(value) && value.length === 0)
    ) {
      cleaned[key as keyof T] = value;
    }
  });

  return cleaned;
};

export const filterArrayOfObj = <T>(
  arr: Array<T>,
  key: string | undefined,
  value: string | number | null | undefined,
  sort: { order: string; key: string } = { order: 'asc', key: null },
): Array<T> => {
  const result =
    arr && arr.length
      ? arr.filter((obj) => {
          //@ts-ignore
          return obj[key] == value;
        })
      : [];
  // console.log('sort received', sort);
  if (sort.key && result.length > 0) {
    return sortByKey(result, sort.key, sort.order);
  }
  return result;
};

export function paramToString(data: object) {
  return data
    ? Object.keys(data)
        .map((key) => `${key}=${data[key]}`)
        .join('&')
    : '';
}

export function sortByKey(array: Array<any>, key: string, order: string) {
  return order === 'desc'
    ? array.sort(function (a, b) {
        var x = a[key];
        var y = b[key];
        return x > y ? -1 : x < y ? 1 : 0;
      })
    : array.sort(function (a, b) {
        var x = a[key];
        var y = b[key];
        return x < y ? -1 : x > y ? 1 : 0;
      });
}

export function sleep(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 *
 * @param xs - Array of Objects
 * @param key - Key by which data needs to be grouped
 * @returns - Object with passed key as grouped value.
 */
export function groupBy<T, K extends keyof T>(xs: T[], key: K): { [key: string]: T[] } {
  return xs.reduce(function (rv: { [key: string]: T[] }, x: T) {
    //@ts-ignore
    (rv[x[key]] = rv[x[key]] || []).push(x);
    return rv;
  }, {});
}

// var groupBy1 = function <TItem, K extends keyof T>(
//   xs: TItem[],
//   key: K,
// ): {[key: string]: TItem[]} {
//   return xs.reduce(function (rv: {[T[K]]: T}, x: $TSFixMe) {
//     (rv[x[key]] = rv[x[key]] || []).push(x);
//     return rv;
//   }, {});
// };

export const HexToRgbA = (hex: any, opacity: number) => {
  let c: any;
  if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
    c = hex.substring(1).split('');
    if (c.length === 3) {
      c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    }
    c = '0x' + c.join('');
    // tslint:disable-next-line:no-bitwise
    return 'rgba(' + [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') + ',' + opacity + ')';
  }
  throw new Error('Bad Hex');
};

export function checkIfFilesAreTooBig(file?: File, allowedSize: number = 10): boolean {
  let valid = true;
  // if (files) {
  // files.map((file) => {
  if (!file) {
    return false;
  }
  console.log('size', file.size);
  const size = file.size / 1024 / 1024;
  console.log('size', size);
  if (size > allowedSize) {
    valid = false;
  }
  // });
  // }
  console.log(valid);
  return valid;
}

export function checkIfFilesAreCorrectType(
  file?: File,
  allowedTypes: string[] = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'],
): boolean {
  let valid = true;
  if (!file) {
    return false;
  }
  // if (file) {
  // files.map((file) => {
  if (!allowedTypes.includes(file.type)) {
    valid = false;
  }
  // });
  // }
  return valid;
}

export function getFileNameFromContentDisposition(contentDisposition: string) {
  if (!contentDisposition) return null;

  const match = contentDisposition.match(/filename="?([^"]+)"?/);

  return match ? match[1] : null;
}

type ArgumentTypes<F extends CallableFunction> = F extends (...args: infer A) => any ? A[0] : never;

export const isNumeric = (num: any) =>
  (typeof num === 'number' || (typeof num === 'string' && num.trim() !== '')) &&
  !isNaN(num as number) &&
  parseFloat(num as string);

export const createOption = (label: string) => ({
  label,
  value: label,
});

// ***Here is code for converting "Base64" to javascript "File Object".***

export async function dataUrlToFile(dataUrl: string, fileName: string, fileType: string): Promise<File> {
  const res: Response = await fetch(dataUrl);
  // console.log('res', res);
  const blob: Blob = await res.blob();
  // console.log('blob', blob);

  return new File([blob], fileName, { type: fileType || 'image/png' });
}
export const formatToTimeofDay = (date: Date, time: string): Date => {
  const newDate = new Date(date);

  switch (time) {
    case 'START':
      newDate.setUTCHours(0, 0, 0, 0);
      break;
    case 'END':
      newDate.setUTCHours(23, 59, 59, 999);
      break;
    default:
      newDate.setUTCHours(0, 0, 0, 0);
      break;
  }
  // newDate.setDate(newDate.getDate() + 1);

  return newDate;
};
export function resolveDateTime(date: string) {
  return moment(date).format('hh:mm A - DD/MM/YYYY');
  // const resolvedDate = new Date(date)
  // return `${resolvedDate.toLocaleTimeString('en-US',{
  //   timeZone:'UTC',hour12:true,hour:'numeric',minute:'numeric'
  // })} -
  //  ${resolvedDate.toLocaleDateString('en-UK',{
  //   year: 'numeric', month: 'numeric', day: 'numeric'
  // })}`
  // return `${resolvedDate.getHours()}:${resolvedDate.getMinutes()} - ${resolvedDate.getDate()}/${resolvedDate.getMonth()}/${resolvedDate.getFullYear()}`
}

export function resolveRequestType(serviceRequest: string) {
  switch (serviceRequest) {
    case 'unscheduledMaintenance':
      return 'Unscheduled';
    case 'roadsideAssistence':
      return 'Assistance';
    case 'accident':
      return 'Accident';
    case 'scheduledMaintenance':
      return 'Scheduled';
    default:
      return serviceRequest;
  }
}

export function resolveServiceVendor(serviceVendor: string) {
  switch (serviceVendor) {
    case 'Update_Garage':
      return 'Update Garage/RSA partner name';
    case 'Logistics_Aggregator':
      return 'Logistics Aggregator';
    case 'Third_Party_Logistics':
      return 'Third Party Logistics';
    case 'D2C_Brand':
      return 'D2C Brand';
    case 'Enterprise':
      return 'Enterprise';
    case 'Grocery_or_Agri_Goods':
      return 'Grocery / Agri Goods';
    default:
      return serviceVendor;
  }
}
export function resolveManageMember(role: string) {
  switch (role) {
    case 'customer':
      return 'Customer';
    case 'customer_representative':
      return 'Customer Representative';
    case 'ClientRepresentative':
      return 'Client Representative';
    case 'Manufacturer':
      return 'Manufacturer';
    case 'SuperAdmin':
      return 'Super Admin';
    case 'Financing':
      return 'Financing';
    default:
      return role;
  }
}

export function resolvevehicleStatus(vehicleStatus: string) {
  switch (vehicleStatus) {
    case 'fault':
      return 'Fault';
    case 'down':
      return 'Down';
    case 'dueForService':
      return 'Due for Service';
    case 'inService':
      return 'In Service';
    case 'serviceCompleted':
      return 'Service Completed';
    default:
      return vehicleStatus;
  }
}

export function resolvePaymentStatus(paymentStatus: string) {
  return paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1);
}

export interface serviceStatusType {
  inService: number;
  completed: number;
  due: number;
  overdue: number;
}

function _escapeRegExp(value: string) {
  return value?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function fuzzySearch(query: string, array: any[], cb: any) {
  const fuzzied = query
    .split('')
    .map((char) => {
      return _escapeRegExp(char) + '.*';
    })
    .join('');
  const regex = new RegExp(fuzzied, 'i');
  return array.filter((item) => cb(regex, item));
}

export const getBase64 = (img: File): Promise<string> => {
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => res(reader.result as string));
    reader.readAsDataURL(img);
  });
};

export const numberWithCommas = (
  number: number,
  withCurrency: boolean = true,
  minimumFractionDigits: number = 2,
  maximumFractionDigits: number = 3
) => {
  if (withCurrency) {
    return number.toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: minimumFractionDigits,
      maximumFractionDigits: maximumFractionDigits,
    });
  } else {
    return number.toLocaleString('en-IN', {
      minimumFractionDigits: minimumFractionDigits,
      maximumFractionDigits: maximumFractionDigits,
    });
  }
};

// checks if a variable is empty
export const isEmpty = (value: any) => {
  let isEmptyValue: boolean = false;

  if (Array.isArray(value)) {
    // check for empty Arrays
    if (value.length === 0 || value.every((element) => element === null)) {
      isEmptyValue = true;
    }
  } else if (value === '' || value === undefined || value === null) {
    // empty string or null or undefined values
    isEmptyValue = true;
  }

  return isEmptyValue;
};

// copy functionality along the app
export const handleCopy = (value: string) => {
  navigator.clipboard
    .writeText(value)
    .then(() => {
      // alert("Copied Successfully");
      toast.success('Copied Successfully!');
    })
    .catch(() => {
      // alert("Error occurred. Try Again!");
      toast.error('Text not copied. Try Again!');
    });
};

// number formatting
export const formatNumber = (value: any) => {
  return Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

// remove .00 for whole numbers
export const toFixedWithoutZeros = (num: number, precision: number) => {
  if (num >= 0 || num <= 0) {
    // @ts-ignore
    return `${1 * num.toFixed(precision)}`;
  } else return '0';
};

// set session storage
export const setSessionStorage = (key: string, value: string) => {
  sessionStorage.setItem(key, value);
};

// get values from session storage
export const getSessionStorage = (key: string) => {
  return sessionStorage.getItem(key);
};

// remove items from session storage
export const removeSessionStorage = (key: string) => {
  return sessionStorage.removeItem(key);
};

// clear session storage
export const clearSessionStorage = () => {
  sessionStorage.clear();
};

// returns array of options acceptable in dropdowns
export const getDropdownOptions = (
  data: any,
  includeAll: boolean = true,
  value_field?: string | null,
  label_field?: string | null,
  additional_label_field?: string | null,
) => {
  const optionList: any = [];

  if (includeAll) {
    optionList.push({
      value: '',
      label: 'All',
    });
  }

  data?.map((data: any) => {
    // concatenating string is needed
    let optionLabel = '';
    if (label_field && additional_label_field) {
      optionLabel = `${data?.[`${label_field}`]} ${data?.[`${additional_label_field}`]}`;
    } else if (label_field && !additional_label_field) {
      optionLabel = data?.[`${label_field}`];
    } else {
      optionLabel = data;
    }
    optionList.push({
      value: value_field ? data?.[`${value_field}`] : data,
      label: optionLabel,
    });
  });

  return optionList;
};

// remove private limited
export const removePvtLtd = (customerName: string) => {
  // Regular expression to match "PRIVATE LIMITED" or "Pvt Ltd" in a case-insensitive manner
  const regex = /PRIVATE LIMITED|Pvt Ltd/gi;
  // Replace occurrences of "PRIVATE LIMITED" or "Pvt Ltd" with an empty string
  const newName = customerName?.replace(regex, '');
  return newName;
};

/**
 * Converts a snake_case string into Title Case (e.g., "total_trips" -> "Total Trips").
 * Handles null or empty strings by returning an empty string.
 *
 * @param {string | null} input - The snake_case string to convert, which may be null.
 * @returns {string} - The string converted to Title Case, or an empty string if the input is null or empty.
 */
export const snakeToTitleCase = (input: string | null): string => {
  // Return empty string if input is null or empty
  if (!input) {
    return '';
  }

  // Split the string by underscores and filter out any empty parts
  const words = input.split('_').filter(Boolean);

  // Capitalize the first letter of each word and join them with a space
  return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

/**
 * Converts a camelCase string into Title Case (e.g., "activeGeofences" -> "Active Geofences").
 * Handles null or empty strings by returning an empty string.
 *
 * @param {string | null} input - The snake_case string to convert, which may be null.
 * @returns {string} - The string converted to Title Case, or an empty string if the input is null or empty.
 */
export const camelToTitleCase = (input: string | null): string => {
  // Return empty string if input is null or empty
  if (!input) {
    return '';
  }

  // split the string by replacing the capital letters with space followed by the letter
  const words = input?.replace(/([A-Z])/g, ' $1');

  // return the words, capitalizing the first letter of the group (e.g., active Geofences -> Active Geofences)
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/* Formats the input text by replacing underscores with spaces and capitalizing the first letter.
 *
 * @param {string} input - The text to be formatted
 * @return {string} The formatted text
 */
export const formatText = (input: string) => {
  if (!input) {
    return '';
  }
  // Replace underscores with spaces
  let result = input?.replace(/_/g, ' ');

  // Capitalize the first letter of the result
  result = result.charAt(0).toUpperCase() + result.slice(1);

  return result;
};

// Function to build query string from parameters
export function buildQueryString(params: any) {
  const query = Object.keys(params)
    .map((key) => {
      if (Array.isArray(params[key])) {
        return params[key]
          .map((value: any) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
          .join('&');
      } else {
        return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
      }
    })
    .join('&');
  return query;
}

// download excel function
export const downloadExcel = (data: any, filename: string = 'Data.xlsx', timestamp: boolean = true) => {
  const keys = Object.keys(data[0]);
  const workbook = new Workbook();
  const worksheet = workbook.addWorksheet('Sheet_1');
  const headerRow = worksheet.addRow(keys);
  headerRow.font = { bold: true };
  data.forEach((item: any) => {
    const rowValues = keys.map((key) => {
      const value = item[key];
      if (value === null || value === undefined) return '';
      if (typeof value === 'number') return value;
      if (typeof value === 'string') {
        const trimmed = value.trim();
        if (trimmed !== '' && !isNaN(Number(trimmed))) {
          return Number(trimmed);
        }
      }
      return value;
    });
    worksheet.addRow(rowValues);
  });
  const _fileName = `${filename}${timestamp ? `_${new Date().getTime()}` : ''}.xlsx`;
  workbook.xlsx.writeBuffer().then((data) => {
    const blob = new Blob([data], { type: 'application/octet-stream' });
    saveAs(blob, _fileName);
  });
};

export const handleExcelDownload = (
  exportData: any,
  mappingFunction: any,
  fileName: string,
  timestamp: boolean,
) => {
  if (!exportData || !exportData.length) {
    alert('No data to download!');
    return;
  } else {
    const dataArray = mappingFunction(exportData);
    if (dataArray && dataArray.length) {
      downloadExcel(dataArray, fileName, timestamp);
    } else {
      toast.error('Error while mapping data!');
    }
  }
};

// get the hour and min from time in hour
export const handleTimeFormat = (time: number) => {
  const decimal = time - Math.floor(time);
  const minutes = decimal * 60;
  const hour = Math.floor(time);
  return `${hour}h ${toFixedWithoutZeros(minutes, 0)}m`;
};

// fetch cookie value of the requested cookie name
export const getCookie = (cookieName: string) => {
  if (typeof window !== 'undefined') {
    let cookies = document.cookie.split(';');
    // Loop through the cookies to find the one with the specified name
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim(); // Trim any leading/trailing spaces
      const cookieParts = cookie.split('=');

      // Check if the cookie name matches the input cookieName
      if (cookieParts[0] === cookieName) {
        // Return the cookie value
        return cookieParts[1];
      } else {
        continue;
      }
    }
  }

  return null;
};

// delete the requested cookie
export const deleteCookie = (cookieName: string) => {
  document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};
/**
 * Converts a given string to lowercase and replaces all spaces with hyphens.
 *
 * @param {string | null | undefined} inputData - The input string to be formatted.
 * @return {string} The formatted string with hyphens, or an empty string if the input is null or undefined.
 *
 *  Eg. "Delivery Vehicle" will be converted to "delivery-vehicle"
 */
export const formattedStringWithHyphens = (
  inputData: string | null | undefined,
  symbol: string = '-',
): string => {
  if (!inputData) {
    return '';
  }

  try {
    return inputData?.toLowerCase()?.replace(/\s+/g, symbol);
  } catch (error) {
    return '';
  }
};

/**
 * Downloads a file from the given URL and saves it with the given name.
 *
 * @param {string} url - The URL of the file to be downloaded.
 * @param {string} name - The name of the file to be saved as.
 *
 * @return {Promise<void>} A promise that resolves when the file has been downloaded.
 *
 * @owner @shailesh-alt-mobility
 */
export const downloadFileFromURL = async (url: string, name: string): Promise<void> => {
  const link = document.createElement('a');
  link.href = url; // Use the lowercase 'url' parameter
  link.setAttribute('download', name); // Specifies the file name
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const trimWord = (word: string, maxLength: number) => {
  if (word.length > maxLength) {
    return word.slice(0, maxLength) + '...';
  }
  return word;
};


export const SAMPLE_SHEET_URL_FOR_BULK_UPLOAD_VEHICLE_LIST =
  'https://alt-public-images.s3.ap-south-1.amazonaws.com/bulk-allocate-template.xlsx';

  export const normalizeToTitle =(str: string): string =>{
    if (!str) return "";
  
    return str
      .trim()
      .toLowerCase()
      .replace(/[_-]+/g, " ") // convert _ or - to space
      .split(/\s+/)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }
