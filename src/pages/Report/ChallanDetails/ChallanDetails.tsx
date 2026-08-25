// libraries
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import React, { useState } from 'react';
import { RiFilter3Line } from 'react-icons/ri';
import 'rsuite/dist/rsuite-no-reset.css';
// components
import Close from '../../../assets/img/close.svg';
import excel from '../../../assets/img/excel.svg';
import StyledButton from '../../../components/StyledButton/StyledButton';
import TableFilterPills from '../../../components/TableFilterPills';
import NewCustomDataTable from '../../DCO/DriverDetails/components/NewCustomDataTable';
import NoResult from '../../NotFound/NoResult';
import ChallanDetailsModal from './ChallanDetailsModal';
import ChallanDetailsSearchBar from './ChallanDetailsSearchBar';
import { ChallanColumns, ChallanColumnsWithCustomer } from './TableData';
import UploadExcelForBulkChallan from './UploadExcelForBulkChallan';
// utils
import { TRANSLATE, exportTableEntriesLimit } from '../../../data/constants';
import { useAuth } from '../../../hooks/useAuth';
import { usePagination } from '../../../hooks/useFleet';
import { trpc } from '../../../utils/trpc';
// styles
import '../Report.scss';

const ChallanDetails = (props: { getPermissions: any }) => {
  // props
  const { getPermissions } = props;
  // user
  const { user } = useAuth();
  // check for challan details permission
  const accessiblePermissions = getPermissions('Report'); // change the title

  // states
  const [usage, setUsage] = useState(false);
  const [open, setOpen] = useState(false);
  const [tablePage, setTablePage] = useState(1);
  const [cityArray, setCityArray] = useState<any>([]);
  const [showMonthlyChallan, setShowMonthlyChallan] = useState<Boolean>(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [challanFilter, setChallanFilter] = useState({
    search_query: '',
    vehicle_category: '' as const,
    model_ids: [],
    models: [], // to show in the filter chips
    city: '',
    from_date: '',
    to_date: '',
    // extra_usage: usage,
    cust_id: null,
    // org_name: "",
    amount_range: [null, null] as (number | null)[],
  });

  // table configurations
  // custom styles of table
  const customStyles = {
    cells: {
      style: {
        width: '120px',
        textAlign: 'center',
      },
    },
  };

  // table pagination
  const {
    rowsPerPage,
    currentPage,
    handlePageChangeForUseQuery,
    order,
    sortField,
    handleChangeRowsPerPage,
    handleSortOrder,
  } = usePagination({
    sortField: 'challan_date',
    order: 'asc',
    initialPage: tablePage,
  });

  // handles table sorting
  const handleSort = async (column: TableColumn<any>, sortDirection: 'asc' | 'desc') => {
    column.sortField && handleSortOrder(column.sortField, sortDirection);
  };

  /*
   * returns column headers based on user
   * for superAdmin, the challan list will be shown along with the customer name
   */
  const tableColumns = () => {
    const headerColumns = user?.accessType === 1 ? ChallanColumnsWithCustomer : ChallanColumns;
    return headerColumns;
    // return showMonthlyReport ? headerColumns : headerColumns.filter((column: any) => !["Extra Usag", "Extra Charg", "Mont"].includes(column.name))
  };

  // querues for table data API
  const challanQueries = {
    ...(challanFilter.search_query !== '' && { search_query: challanFilter.search_query }),
    ...(challanFilter.vehicle_category !== '' && { vehicle_category: challanFilter.vehicle_category }),
    ...(challanFilter.city !== '' && { city: challanFilter.city }),
    ...(challanFilter.cust_id !== null && { cust_id: challanFilter.cust_id }),
    ...(challanFilter.model_ids.length > 0 && { model_ids: challanFilter.model_ids }),
    ...(challanFilter.amount_range[0] !== null && { amount_min: challanFilter.amount_range[0] }),
    ...(challanFilter.amount_range[1] !== null && { amount_max: challanFilter.amount_range[1] }),
    ...(challanFilter.from_date !== '' && { date_min: challanFilter.from_date }),
    ...(challanFilter.to_date !== '' && { date_max: challanFilter.to_date }),
  };

  // table data
  // @ts-ignore
  const challanData = trpc.vehicle.getAllChallans.useQuery({
    limit: rowsPerPage,
    page_no: currentPage,
    sortField: sortField,
    order: order,
    ...challanQueries,
  });

  // export data for download
  // @ts-ignore
  const exportChallanData = trpc.vehicle.getAllChallans.useQuery({
    limit: exportTableEntriesLimit,
    page_no: currentPage,
    sortField: sortField,
    order: order,
    ...challanQueries,
  });
  const exportData = exportChallanData.data;

  // check for permission
  const hasPermission = (permissionName: string): boolean => {
    return accessiblePermissions.includes(permissionName);
  };

  // set filter data for the table
  const filterDataHandler = (filter: string, type: string) => {
    setChallanFilter((prev: any) => {
      const newState = {
        ...prev,
        [`${type}`]: filter,
      };
      return newState;
    });
  };

  // handles filter
  const handleVehicleDataFilter = (filter: string, type: string) => {
    filterDataHandler(filter, type);
    challanData.refetch();
  };

  // open filter modal
  const handleOpenFilter = () => {
    setOpen(!open);
  };

  // set the table filters
  const handlePopupDataArray = (data: any) => {
    setChallanFilter((prevData: any) => ({
      ...prevData,
      vehicle_category: data.vehicle_category,
      city: data.city,
      model_ids: data.model_ids,
      models: data.models,
      cust_id: data.cust_id,
      org_name: data.org_name,
      from_date: data.from_date,
      to_date: data.to_date,
      // extra_usage: data.extra_usage,
      amount_range: data.amount_range,
    }));
    // filterByCity(data);
  };

  // remove filter
  const removeFilter = (keyToRemove: any) => {
    if (keyToRemove === 'dateRange') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        from_date: '',
        to_date: '',
      }));
    }
    // city: "",
    // cust_id: null,
    else if (keyToRemove === 'search_query') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        search_query: '',
      }));
    } else if (keyToRemove === 'org_name') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        org_name: '',
        cust_id: null,
      }));
    } else if (keyToRemove === 'vehicle_category') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        vehicle_category: '' as const,
      }));
    } else if (keyToRemove === 'models' || keyToRemove === 'model_ids') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        model_ids: [],
        models: [],
      }));
    } else if (keyToRemove === 'city') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        city: '',
      }));
    } else if (keyToRemove === 'amount_range') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        amount_range: [null, null],
      }));
    } else if (keyToRemove === 'from_date') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        from_date: '',
      }));
    } else if (keyToRemove === 'to_date') {
      setChallanFilter((prevFilter: any) => ({
        ...prevFilter,
        to_date: '',
      }));
    }
    setCityArray((prevCityArray: any) => prevCityArray.filter((filter: any) => !filter[keyToRemove]));
    // challanData.refetchData(); // change the title
  };

  const ExcelDataList = (data: any) => {
    const dataList: any[] = data.map((row: any) => {
      // for superadmin
      if (user?.accessType === 1) {
        return {
          'Vehicle Id': row?.vehicle_id ?? '--',
          'Registration No': row?.vehicle?.reg_no ?? '--',
          Manufacturer: row?.vehicle?.vehicleModelDetails?.manufacturer_name ?? '--',
          Category: row?.vehicle?.vehicleModelDetails?.vehicle_category ?? '--',
          City: row?.vehicle?.city ?? '--',
          Customer: row?.vehicle?.customerDetails?.org_name,
          'Challan Number': row?.challan_number ?? '--',
          'Offense Details': row?.offense_details ?? '--',
          'Challan Date': row?.challan_date ?? '--',
          Amount: row?.amount ?? '--',
          Status: row?.challan_status ?? '--',
        };
      }
      // for other users
      else {
        return {
          'Vehicle Id': row?.vehicle_id ?? '--',
          'Registration No': row?.vehicle?.reg_no ?? '--',
          Manufacturer: row?.vehicle?.vehicleModelDetails?.manufacturer_name ?? '--',
          Category: row?.vehicle?.vehicleModelDetails?.vehicle_category ?? '--',
          City: row?.vehicle?.city ?? '--',
          'Challan Number': row?.challan_number ?? '--',
          'Offense Details': row?.offense_details ?? '--',
          'Challan Date': row?.challan_date ?? '--',
          Amount: row?.amount ?? '--',
          Status: row?.challan_status ?? '--',
        };
      }
    });
    return dataList;
  };

  // generate excel for download
  const generateExcel = async (data: any) => {
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    // Add data to worksheet
    const columns = Object.keys(data[0])?.map((key) => ({
      header: key,
      key: key,
    }));
    worksheet.columns = columns;

    // create the cells
    data.forEach((row: any) => {
      // Loop through the row and replace null values with "N/A"
      const modifiedRow = columns.map((column) => {
        const value = row[column.key];
        return value !== null ? value : 'N/A';
      });
      worksheet.addRow(modifiedRow);
    });

    // Check if any of the columns to check are present in the data
    const columnsToCheck = ['distance_travelled', 'monthly_km_reading'];
    const columnsInData = Object.keys(data[0]);
    const relevantColumns = columnsToCheck.filter((column) => columnsInData.includes(column));

    // Apply formatting conditionally only if relevant columns are present
    if (relevantColumns.length > 0) {
      worksheet.eachRow((row, rowNumber) => {
        relevantColumns.forEach((column) => {
          const columnIndex = worksheet.columns.findIndex((col) => col.key === column) + 1;
          const cell = row.getCell(columnIndex);
          if (cell && cell.value && typeof cell.value === 'number' && cell.value >= 5000) {
            cell.fill = {
              type: 'pattern',
              pattern: 'solid',
              fgColor: { argb: 'FFFF0000' },
            };
            cell.font = {
              color: { argb: 'FF000000' },
            };
          }
        });
      });
    }
    // Generate Excel File
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(blob, 'Challan Details.xlsx');
  };

  /**
   * @date 23-06-2025
   * @description
   * Handle upload success callback from the modal
   * Store the registration numbers and close the modal
   *
   * @author Nikhil Thakur
   */
  const handleUploadSuccess = (registrationNumbers: string[]) => {
    console.log('Uploaded registration numbers:', registrationNumbers);
    // The modal now handles the complete workflow internally
  };

  /**
   * @date 23-06-2025
   * @description
   * Upload excel sheet with registration number and make an api call to
   * fetch the challan details for the vehicles
   *
   * @author Nikhil Thakur
   */
  const fetchBulkChallan = () => {};

  return (
    <div className="challan-parent">
      {/* page heading */}
      <div className="top-head">
        <div className="Report-header">Challan Details</div>
      </div>
      {/* body */}
      <div className="bottom">
        <div className=" full-width d-flex justify-content-between">
          {/* search bar */}
          <div className="ReportSearchBar ">
            <ChallanDetailsSearchBar
              className="full-width"
              placeholder="Search Vehicle by registration no"
              handleChange={(filter: string) => {
                handleVehicleDataFilter(filter, 'search_query');
              }}
              handleKeyPress={(event: React.KeyboardEvent<HTMLInputElement>) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                }
              }}
            />
          </div>
          <div className="d-flex gap-3">
            {hasPermission('Fetch Bulk Challan') && (
              <StyledButton
                title="Fetch Bulk Challan"
                // btnStyle={{
                //   border: '1px solid #005C8F',
                //   color: '#005C8F',
                //   background: '#FFF',
                //   borderRadius: '4px',
                //   padding: '8px',
                // }}
                onClick={() => setIsUploadModalOpen(true)}
              />
            )}

            {/* download excel */}
            {hasPermission('Download Reports') ? (
              <StyledButton
                title="Download Report"
                btnStyle={{
                  border: '1px solid #005C8F',
                  color: '#005C8F',
                  background: '#FFF',
                  borderRadius: '4px',
                  padding: '8px',
                }}
                btnWrapperClass="Report-btnn"
                onClick={() => generateExcel(ExcelDataList(exportData.data))}
                leftIcon={<img src={excel} alt="" style={{ height: '1.2rem', marginRight: '0.5rem' }} />}
              />
            ) : null}
            {/* filter */}
            <StyledButton
              rightIcon={
                <RiFilter3Line
                  style={{
                    width: 16,
                    height: 16,
                    color: '#828282',
                    marginLeft: 8,
                  }}
                />
              }
              onClick={() => handleOpenFilter()}
              className="primary-btn outline font-med-14 grey"
              title={'Filter'}
            />
          </div>
        </div>
        {/* filters pill */}
        <TableFilterPills filterObj={challanFilter} removeFilter={removeFilter} />

        <div
          className={`filter-label-container d-flex gap-2 w-100 my-3 ${cityArray.length !== 0 ? '' : 'd-none'}`}
        >
          {cityArray.map((filter: any, index: any) =>
            Object.entries(filter).map(
              ([key, value]) =>
                value && (
                  <div
                    key={index}
                    className="p-2 d-flex gap-2  align-items-center"
                    style={{
                      width: 'fit-content',
                      borderRadius: '16px',
                      background: '#F5F8FC',
                      border: '1px solid #CCE8ED',
                    }}
                  >
                    <div style={{ fontSize: '14px', color: '#555459' }}>
                      {TRANSLATE[`${key}`] ? TRANSLATE[`${key}`] : key}:
                    </div>
                    <div
                      style={{
                        color: '#005C8F',
                        fontWeight: '600',
                        fontSize: '14px',
                      }}
                    >
                      {` ${value}`}
                    </div>
                    <div onClick={() => removeFilter(key)}>
                      <img style={{ cursor: 'pointer' }} src={Close} alt="Close icon" />
                    </div>
                  </div>
                ),
            ),
          )}
        </div>
        {/* challan table */}
        <div className="bottom-box">
          <div className="bottom-box-table fleetTable">
            <NewCustomDataTable
              currentPage={tablePage}
              customStyles={customStyles}
              data={challanData?.data?.data ?? []}
              paginationServer={true}
              defaultSortAsc={true}
              progressPending={challanData.isFetching || challanData.isLoading}
              paginationTotalRows={challanData?.data?.meta_data?.count ?? 0}
              paginationPerPage={rowsPerPage}
              onSort={handleSort}
              sortServer
              onChangeRowsPerPage={handleChangeRowsPerPage}
              onChangePage={(val: number) => handlePageChangeForUseQuery(val)}
              noDataComponent={<NoResult />}
              columns={tableColumns()}
            />
          </div>
        </div>
      </div>
      <ChallanDetailsModal
        show={open}
        close={() => setOpen(false)}
        filter={challanFilter}
        onData={(data: any) => handlePopupDataArray(data)}
      />

      {/* Upload Excel Modal for Bulk Challan */}
      <UploadExcelForBulkChallan
        open={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  );
};
export default ChallanDetails;
