import ExcelJS from 'exceljs';

type DataRow = Record<string, any>;
type CustomColumnNames = Record<string, string>;

export const exportToExcel = async (
  data: DataRow[],
  customColumnNames: CustomColumnNames,
  fileName: string = 'data.xlsx',
  columnOrder?: string[],
): Promise<void> => {
  // Create a new workbook
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Sheet1');

  // Extract all unique keys from data
  const allKeys = Array.from(new Set(data.flatMap((item) => Object.keys(item))));

  // Determine the order of keys
  let orderedKeys: string[];
  if (columnOrder && columnOrder.length > 0) {
    // Use provided column order, but include any keys not in the order at the end
    const orderedSet = new Set(columnOrder);
    const remainingKeys = allKeys.filter((key) => !orderedSet.has(key));
    orderedKeys = [...columnOrder.filter((key) => allKeys.includes(key)), ...remainingKeys];
  } else {
    orderedKeys = allKeys;
  }

  // Map all keys to headers, using custom names where provided
  const headers = orderedKeys.map((key) => {
    let headerName = customColumnNames[key] || key;

    // Format only date headers to dd/mm/yyyy if they match the yyyy-mm-dd pattern
    if (/^\d{4}-\d{2}-\d{2}$/.test(key)) {
      const [year, month, day] = key.split('-');
      headerName = `${day}/${month}/${year}`;
    }

    return {
      header: headerName,
      key,
    };
  });

  // Set headers in the worksheet
  worksheet.columns = headers;

  // Add rows to the worksheet
  data.forEach((item) => {
    const row: DataRow = {};
    allKeys.forEach((key) => {
      row[key] = item[key] != null ? item[key] : 0;
    });
    worksheet.addRow(row);
  });

  // Write the workbook to a file
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
