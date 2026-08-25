// Updated DataTable Component
import React from 'react';
import {
  RiSkipBackLine,
  RiSkipForwardLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiArrowDownSLine,
} from 'react-icons/ri';
import TooltipInfo from './TooltipInfo';
import './CustomerTable.scss';

// Define the type for the table row data
interface TableData {
  chassisNo: string;
  registrationNo: string;
  city: string;
  distanceTravelled: number;
  trancheName: string;
  customerName?: string; // Optional, based on permission
  vehicleCategory: string;
  makeAndModel: string;
  extra_km_charge_per_km: number;
  permitted_monthly_km: number;
}

// Define the props for the DataTable component
interface DataTableProps {
  data: TableData[];
  showCustomerName: boolean; // Toggle based on user permission
  totalPage: number;
  currentPage: number;
  pageChange?: (page: number) => void;
  itemsPerPageChange?: (itemsPerPage: number) => void;
  itemsPerPage: number;
  isDateRangeMoreThanOneMonth: boolean; // Flag to check if date range exceeds 1 month
}

const DataTable: React.FC<DataTableProps> = ({
  data,
  showCustomerName,
  totalPage,
  currentPage,
  pageChange,
  itemsPerPageChange,
  itemsPerPage,
  isDateRangeMoreThanOneMonth,
}) => {
  // Calculate the number of pages
  const totalPages = Math.ceil(totalPage / itemsPerPage);

  // Handle page change
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      pageChange?.(page); // Trigger callback if provided
    }
  };

  // Handle items per page change
  const handleItemsPerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newItemsPerPage = parseInt(event.target.value, 10);
    // setCurrentPage(1); // Reset to first page
    if (itemsPerPageChange) {
      itemsPerPageChange(newItemsPerPage);
    }
  };

  // Calculate Overused Kms: distanceTravelled - permitted_monthly_km
  const calculateOverusedKms = (distanceTravelled: any, permittedMonthlyKm: any): number | null => {
    try {
      // If date range is more than 1 month, return null
      if (isDateRangeMoreThanOneMonth) {
        return null;
      }

      // Check if permitted_monthly_km is missing/null/undefined BEFORE converting
      // Note: We check the original value to avoid Number(null) = 0 issue
      if (permittedMonthlyKm === null || permittedMonthlyKm === undefined || permittedMonthlyKm === '') {
        return null;
      }

      const distance = Number(distanceTravelled);
      const permitted = Number(permittedMonthlyKm);

      // Check if values are valid numbers after conversion
      if (isNaN(distance) || isNaN(permitted)) {
        return null;
      }

      // If permitted is 0, it likely means "not available" (since formatResponse converts null/undefined to 0)
      // In this case, we should return null to show "-" instead of calculating
      if (permitted === 0) {
        return null;
      }

      const overused = distance - permitted;
      // Return 0 if negative (no overuse), otherwise return the positive value
      return overused > 0 ? overused : 0;
    } catch (error) {
      // If any error occurs, return null to show '-'
      console.error('Error calculating overused kms:', error);
      return null;
    }
  };

  // Calculate Overused Charge: extra_km_charge_per_km * overusedKms
  const calculateOverusedCharge = (extraKmChargePerKm: any, overusedKms: number | null): number | null => {
    try {
      // If date range is more than 1 month or overused kms is null, return null
      if (isDateRangeMoreThanOneMonth || overusedKms === null) {
        return null;
      }

      const chargePerKm = Number(extraKmChargePerKm);

      // Check if charge per km is valid
      if (isNaN(chargePerKm) || chargePerKm === null || chargePerKm === undefined) {
        return null;
      }
      if (overusedKms === null || overusedKms === undefined || overusedKms === 0) {
        return null;
      }

      return chargePerKm * overusedKms;
    } catch (error) {
      // If any error occurs, return null to show '-'
      console.error('Error calculating overused charge:', error);
      return null;
    }
  };

  // Safety check for data
  if (!data || !Array.isArray(data)) {
    return (
      <div className="mt-4">
        <p>No data available.</p>
      </div>
    );
  }

  return (
    <>
      <div className="customer-table-container">
        {/* Table */}
        {data.length > 0 ? (
          <div className="customer-table-wrapper">
            <table className="customer-table">
              <thead>
                <tr className="customer-table-header-row">
                  <th className="customer-table-header-cell">Chassis No</th>
                  <th className="customer-table-header-cell">Registration No</th>
                  <th className="customer-table-header-cell">City</th>
                  <th className="customer-table-header-cell">Distance Travelled</th>
                  <th className="customer-table-header-cell">Permitted Kms</th>
                  <th className="customer-table-header-cell">
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'center' }}
                    >
                      Overused Kms
                      {isDateRangeMoreThanOneMonth && (
                        <TooltipInfo tooltipTitle="Overused Kms shown only for 1-month range" />
                      )}
                    </div>
                  </th>
                  <th className="customer-table-header-cell">Per Km Charge</th>
                  <th className="customer-table-header-cell">
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'center' }}
                    >
                      Overused Charge
                      {isDateRangeMoreThanOneMonth && (
                        <TooltipInfo tooltipTitle="Overused Charge shown only for 1-month range" />
                      )}
                    </div>
                  </th>
                  <th className="customer-table-header-cell">Tranche Name</th>
                  {showCustomerName && <th className="customer-table-header-cell">Customer Name</th>}
                  <th className="customer-table-header-cell">Vehicle Category</th>
                  <th className="customer-table-header-cell">Make and Model</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item: any, index: number) => {
                  try {
                    const overusedKms = calculateOverusedKms(
                      item.distanceTravelled,
                      item.permitted_monthly_km,
                    );

                    const overusedCharge = calculateOverusedCharge(item.extra_km_charge_per_km, overusedKms);

                    return (
                      <tr key={index} className="customer-table-data-row">
                        <td className="customer-table-cell">{item?.chassisNo ?? '-'}</td>
                        <td className="customer-table-cell">{item?.registrationNo ?? '-'}</td>
                        <td className="customer-table-cell">{item?.city ?? '-'}</td>
                        <td className="customer-table-cell">
                          {isNaN(Number(item?.distanceTravelled)) ? '-' : item.distanceTravelled}
                        </td>
                        <td className="customer-table-cell">
                          {isNaN(Number(item?.permitted_monthly_km)) ||
                          item?.permitted_monthly_km === null ||
                          item?.permitted_monthly_km === undefined
                            ? '-'
                            : Number(item.permitted_monthly_km).toLocaleString()}
                        </td>
                        <td className="customer-table-cell">
                          {overusedKms === null
                            ? '-'
                            : Number(overusedKms).toLocaleString('en-US', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                        </td>
                        <td className="customer-table-cell">
                          {isNaN(Number(item?.extra_km_charge_per_km)) ||
                          item?.extra_km_charge_per_km === null ||
                          item?.extra_km_charge_per_km === undefined
                            ? '-'
                            : Number(item.extra_km_charge_per_km).toFixed(2)}
                        </td>
                        <td className="customer-table-cell">
                          {overusedCharge === null
                            ? '-'
                            : Number(overusedCharge).toLocaleString('en-US', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                        </td>
                        <td className="customer-table-cell">{item?.trancheName ?? '-'}</td>
                        {showCustomerName && (
                          <td className="customer-table-cell">{item?.customerName ?? 'N/A'}</td>
                        )}
                        <td className="customer-table-cell">{item?.vehicleCategory ?? '-'}</td>
                        <td className="customer-table-cell">{item?.makeAndModel ?? '-'}</td>
                      </tr>
                    );
                  } catch (error) {
                    console.error('Error rendering table row:', error, item);
                    return (
                      <tr key={index} className="customer-table-data-row">
                        <td className="customer-table-cell" colSpan={showCustomerName ? 12 : 11}>
                          Error loading row data
                        </td>
                      </tr>
                    );
                  }
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No data available.</p>
        )}
      </div>

      {/* Pagination - Only visible when there is data */}
      {data.length > 0 && totalPage > 0 && (
        <div className="customer-table-pagination">
          {/* "per page" button - white background */}
          <button className="customer-table-pagination-button" disabled>
            per page
          </button>

          {/* Items per page dropdown - light grey background */}
          <div className="customer-table-pagination-select-wrapper">
            <select
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              className="customer-table-pagination-select"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <div className="customer-table-pagination-select-icon">
              <RiArrowDownSLine />
            </div>
          </div>

          {/* Navigation buttons and showing text */}
          <div className="customer-table-pagination-navigation">
            {/* First page button - light grey */}
            <button
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              className="customer-table-pagination-nav-button"
            >
              <RiSkipBackLine />
            </button>

            {/* Previous page button - light grey */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="customer-table-pagination-nav-button"
            >
              <RiArrowLeftSLine />
            </button>

            {/* Showing text - white background button */}
            <button className="customer-table-pagination-button" disabled>
              Showing {totalPage > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
              {Math.min(currentPage * itemsPerPage, totalPage)} of {totalPage}
            </button>

            {/* Next page button - light grey */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="customer-table-pagination-nav-button"
            >
              <RiArrowRightSLine />
            </button>

            {/* Last page button - light grey */}
            <button
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage >= totalPages}
              className="customer-table-pagination-nav-button"
            >
              <RiSkipForwardLine />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default DataTable;
