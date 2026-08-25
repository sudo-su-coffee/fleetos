import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RiFilter3Line, RiDownloadLine } from 'react-icons/ri';
import StyledButton from '../../../components/StyledButton/StyledButton';
import { PageWrapper } from '../../../components/StyledComponents/PageWrapper';
import DynamicAlertBox from './DyanamicAlert';
import { trpc } from '../../../utils/trpc';
import DataTable from './CustomerTable';
import { getTrancheOption } from '../../../utils/api/tranche';
import { getFilterVehicleReport, getVehicleReport } from '../../../utils/api/commonAPIs';
import LoaderScreen from '../../../components/Loader';
import FleetDateAndDatePicker from '../../../components/newComponents/FleetDateAndDatePicker';
import excel from '../../../assets/img/excel.svg';
import { exportToExcel } from './ExportToExcel';
import { useAuth } from '../../../hooks/useAuth';
import SearchBar from '../../../components/_NEW/Search';
import moment from 'moment';
import { toast } from 'react-hot-toast';

// Define a type or interface for the input objects

const PERMITTED_EMAILS = new Set([
  'superadmin@alt-mobility.com',
  'pratibha@alt-mobility.com',
  'kshitij@alt-mobility.com',
  'jay.ranvir@alt-mobility.com',
  'aayushi.jain@alt-mobility.com',
  'apekshya.basera@alt-mobility.com',
  'mohit.kumar2@alt-mobility.com',
]);

// Define the output object type (optional)
interface OutputObject {
  chassisNo: string;
  registrationNo: string;
  city: string;
  distanceTravelled: string;
  permitted_monthly_km: number;
  extra_km_charge_per_km: number;
  trancheName: string;
  customerName: string;
  vehicleCategory: string;
  makeAndModel: string;
}

type CustomColumnNames = Record<string, string>;

// Add typing for the `data` parameter and `map` function
const formatResponse = (data: any | undefined | null): OutputObject[] => {
  if (!Array.isArray(data.data)) {
    return [];
  }

  return data?.data?.map((obj: any, index: number) => ({
    chassisNo: obj?.vehicle_id,
    registrationNo: obj?.reg_no,
    city: obj?.city,
    distanceTravelled: parseFloat(obj?.distancetravelled)?.toFixed(2) || '0.00',
    permitted_monthly_km: parseFloat(obj?.permitted_monthly_km || obj?.permitted_monthly_kms || 0),
    extra_km_charge_per_km: parseFloat(obj?.extra_km_charge_per_km || obj?.extra_km_charge || 0),
    trancheName: obj?.tranche,
    customerName: obj?.org_name,
    vehicleCategory: obj?.vehicle_category,
    makeAndModel: `${obj?.manufacturer_name} ${obj?.model_name}`,
  }));
};

const CustomerReports = (props: { getPermissions: any }) => {
  const { logout, user } = useAuth();

  //Default date
  const today = new Date();
  const twoDaysAgo = new Date();
  twoDaysAgo.setDate(today.getDate() - 1);

  const [filterData, setFilterData] = useState<any[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [trancheOptionData, setTrancheOptionData] = useState<any>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [filterTableData, setFilterTableData] = useState<any>([]);
  const [page, setPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState(50);
  const [searchInput, setSearchInput] = useState<string>(''); // State for search input
  const [loading, setLoading] = useState(false);
  const [searchTrigger, setSearchTrigger] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);

  const [startDate, setStartDate] = useState<Date>(twoDaysAgo);
  const [endDate, setEndDate] = useState<Date>(today);

  const vehicleInfo = {
    TWO: ['2W_low', '2W_high'],
    THREE: ['L5N', 'L7'],
    FOUR: ['4W_Cargo', '4W'],
    ALL: [],
  };

  const { data: customerData, isLoading: isLoadingCustomers } =
    //@ts-ignore
    trpc.customer.getAllFilteredCutomers.useQuery();
  //@ts-ignore
  const { data: citiesData, isLoading: isLoadingCities } = trpc.vehicle.getVehicleCities.useQuery();
  //@ts-ignore
  const { data: modelIdsData, isLoading: isLoadingModels } = trpc.vehicle.getModalIds.useQuery();

  const getTrancheOptions = async (): Promise<void> => {
    const response = await getTrancheOption();
    setTrancheOptionData(response);
  };

  const handleNewPageCallback = (page: number) => {
    setPage(page);
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    setItemsPerPage(itemsPerPage);
  };

  // city dropdown options
  const cityOptions = useMemo(() => {
    const cityList = citiesData?.data || [];
    return [
      { value: 'all', label: 'All' },
      ...cityList
        .filter((city: string) => city) // Filter out undefined or empty cities
        .map((city: string) => ({ value: city, label: city })),
    ];
  }, [citiesData]);

  //make and model options
  const modelOptions = useMemo(() => {
    const modelList = modelIdsData?.data || [];
    return modelList
      .filter((model: any) => model?.model_id && model?.manufacturer_name && model?.model_name) // Filter invalid models
      .map((model: any) => ({
        value: model.model_id,
        label: `${model.manufacturer_name} ${model.model_name}`,
      }));
  }, [modelIdsData]);

  //Customer options
  const customerOptions = useMemo(() => {
    const customerList = customerData || [];
    return customerList
      .filter((customer: any) => customer?.cust_id && customer?.org_name) // Filter invalid customers
      .map((customer: any) => ({
        value: customer.cust_id,
        label: customer.org_name,
      }));
  }, [customerData]);

  const handleFilterChange = (filter: any) => {
    setStartDate(filter?.startDate);
    setEndDate(filter?.endDate);
  };

  // Calculate Overused Kms: distanceTravelled - permitted_monthly_km
  const calculateOverusedKms = (distanceTravelled: any, permittedMonthlyKm: any) => {
    const days = moment(endDate).diff(moment(startDate), 'days');
    if (days > 30) {
      return null;
    }

    try {
      // Check if permitted_monthly_km is missing/null/undefined BEFORE converting
      if (permittedMonthlyKm === null || permittedMonthlyKm === undefined || permittedMonthlyKm === '') {
        return null;
      }

      const distance = Number(distanceTravelled);
      const permitted = Number(permittedMonthlyKm);

      // Check if values are valid numbers after conversion
      if (isNaN(distance) || isNaN(permitted)) {
        return null;
      }

      // If permitted is 0, it likely means "not available"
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
  const calculateOverusedCharge = (extraKmChargePerKm: any, overusedKms: number | null) => {
    const days = moment(endDate).diff(moment(startDate), 'days');
    if (days > 30) {
      return null;
    }
    try {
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

  // Download Report in Excel
  const handleDownload = async () => {
    setDownloadLoading(true); // Start loading when download begins
    try {
      const updatedParams = updateApiParams();
      const params = {
        limit: itemsPerPage,
        page_no: page,
        vehicle_category: updatedParams.vehicle_category || vehicleInfo['ALL'],
        model_ids: updatedParams.model_ids,
        city: updatedParams.city,
        fleet_req_id: updatedParams.fleet_req_id,
        sortField: [],
        cust_id: updatedParams.org_id,
        order: 'desc',
        start_date: startDate,
        end_date: endDate,
      };

      let res = await getVehicleReport(params);

      if (res?.data?.data) {
        let data = res.data.data;

        // Calculate and add Overused Kms and Overused Charge to each row
        const dataWithCalculations = data.map((item: any) => {
          const distanceTravelled = parseFloat(item?.distancetravelled || item?.total_distance || 0);
          const permittedMonthlyKm = parseFloat(
            item?.permitted_monthly_km || item?.permitted_monthly_kms || 0,
          );
          const extraKmChargePerKm = parseFloat(item?.extra_km_charge_per_km || item?.extra_km_charge || 0);

          const overusedKms = calculateOverusedKms(distanceTravelled, permittedMonthlyKm);
          const overusedCharge = calculateOverusedCharge(extraKmChargePerKm, overusedKms);

          return {
            ...item,
            overused_kms: overusedKms !== null ? Number(overusedKms?.toFixed(2)) : '',
            overused_charge: overusedCharge !== null ? Number(overusedCharge?.toFixed(2)) : '',
          };
        });

        const customColumnNames: CustomColumnNames = {
          vehicle_id: 'Vehicle ID',
          reg_no: 'Registration Number',
          manufacturer_name: 'Manufacturer',
          model_name: 'Model Name',
          vehicle_category: 'Vehicle Category',
          total_distance: 'Total Distance Travelled',
          distancetravelled: 'Distance Travelled',
          permitted_monthly_km: 'Permitted Monthly Kms',
          extra_km_charge_per_km: 'Per Km Charge',
          overused_kms: 'Overused Kms',
          overused_charge: 'Overused Charge',
        };

        // Define column order with Overused Kms and Overused Charge right after Permitted Monthly Kms
        const columnOrder = [
          'vehicle_id',
          'reg_no',
          'manufacturer_name',
          'model_name',
          'customer_name',
          'tranche',
          'city',
          'asset_type',
          'asset_category',
          'vehicle_category',
          'total_distance',
          'distancetravelled',
          'permitted_monthly_km',
          'overused_kms',
          'extra_km_charge_per_km',
          'overused_charge',
        ];

        exportToExcel(
          dataWithCalculations,
          customColumnNames,
          `vehicle_data ${startDate} - ${endDate}.xlsx`,
          columnOrder,
        );
      }
    } catch (error) {
      // console.log('handleDownload Error', error);
    } finally {
      setDownloadLoading(false); // Stop loading once done
    }
  };
  // Update filter data once all queries are successfully loaded
  useEffect(() => {
    getTrancheOptions();

    if (!isLoadingCustomers && !isLoadingCities && !isLoadingModels) {
      const filterData = [];

      // Conditionally add the "Customer" filter only if user.email matches
      if (PERMITTED_EMAILS.has(user.email)) {
        filterData.push({
          label: 'Customer',
          options: customerOptions,
        });
      }

      // Always add these filters
      filterData.push(
        { label: 'Make and Model', options: modelOptions, multiselect: true },
        { label: 'City', options: cityOptions, multiselect: true },
        { label: 'Tranche', options: trancheOptionData, multiselect: true },
        {
          label: 'Vehicle Category',
          options: [
            { value: 'TWO', label: '2W' },
            { value: 'THREE', label: '3W' },
            { value: 'FOUR', label: '4W' },
            { value: 'ALL', label: 'ALL' },
          ],
          multiselect: true,
        },
      );

      setFilterData(filterData);
    }
  }, [isLoadingCustomers, isLoadingCities, isLoadingModels, user.email]);

  const closeModel = () => {
    setOpen(false);
  };

  const handleSearch = async (query?: string) => {
    const searchQuery = query || searchInput;
    if (!searchQuery) {
      toast.error('Please enter a vehicle ID.');
      return;
    }

    try {
      setLoading(true);
      setSearchTrigger(true);
      let params = {
        search_query: searchQuery,
        start_date: startDate,
        end_date: endDate,
      };

      const response = await getFilterVehicleReport(params); // Replace with the actual API function
      if (response?.data?.data) {
        let data = formatResponse(response.data.data);
        setTotalPages(response.data.data.totalCount);
        setFilterTableData(data);
      } else {
        alert('No data found for the entered vehicle ID.');
      }
    } catch (error) {
      // console.error('Error fetching vehicle data:', error);
      alert('An error occurred while fetching vehicle data.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (query: string) => {
    handleSearch(query);
  };

  const handleSelect = (selectedValues: Record<string, string>) => {
    try {
      const updatedFilters = Object.entries(selectedValues).map(([label, value]) => ({
        label,
        value,
      }));
      setSelectedFilters(updatedFilters);
    } catch (err) {
      // console.log('=====>', err);
    }
  };

  const removeFilter = (filter: any) => {
    setSelectedFilters((prevFilters) => prevFilters.filter((f) => f?.value !== filter?.value));
  };

  function updateApiParams() {
    const apiParams = {
      limit: itemsPerPage,
      page_no: page,
      vehicle_category: vehicleInfo['ALL'],
      model_ids: [],
      city: [],
      fleet_req_id: [],
      sortField: [],
      org_id: '',
      order: 'desc',
      start_date: '',
      end_date: '',
    };

    selectedFilters?.forEach((filter: any) => {
      switch (filter?.label) {
        case 'dateRange':
          apiParams.start_date = filter?.value?.startDate.replace(/\//g, '-');
          apiParams.end_date = filter?.value?.endDate.replace(/\//g, '-');
          break;

        case 'Make and Model':
          apiParams.model_ids = filter?.value?.map((model: any) => model?.value);
          break;

        case 'Customer':
          apiParams.org_id = filter?.value?.value || '';
          break;

        case 'City':
          apiParams.city = filter?.value?.map((city: any) => city?.value);
          break;

        case 'Tranche':
          apiParams.fleet_req_id = filter?.value?.map((tranche: any) => tranche?.value);
          break;

        case 'Vehicle Category':
          const selectedCategories = filter?.value?.map((category: any) => category?.value);
          apiParams.vehicle_category = selectedCategories?.reduce(
            (acc: any, category: any) => acc?.concat((vehicleInfo as any)[category] || []),
            [],
          );
          break;

        default:
          break;
      }
    });

    return apiParams;
  }

  // Debounce function to prevent rapid API calls
  const useDebounce = (callback: Function, delay: number) => {
    const timer = useRef<NodeJS.Timeout | null>(null);

    return useCallback(
      (...args: any[]) => {
        if (timer.current) {
          clearTimeout(timer.current);
        }
        timer.current = setTimeout(() => {
          callback(...args);
        }, delay);
      },
      [callback, delay],
    );
  };

  // Utility function to filter out undefined or null values from an object
  function cleanObject(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
      Object.entries(obj).filter(([_, value]) => value !== undefined && value !== null),
    );
  }

  const getFilteredData = async (): Promise<void> => {
    setLoading(true);
    if (searchInput) {
      setSearchInput('');
      setSearchTrigger(false);
    }
    try {
      const updatedParams = updateApiParams();
      const params = {
        limit: itemsPerPage,
        page_no: page,
        vehicle_category: updatedParams?.vehicle_category || vehicleInfo['ALL'],
        model_ids: updatedParams?.model_ids,
        city: updatedParams?.city,
        fleet_req_id: updatedParams?.fleet_req_id,
        sortField: [],
        cust_id: updatedParams?.org_id,
        order: 'desc',
        start_date: startDate,
        end_date: endDate,
      };

      const cleanedParams = cleanObject(params);

      if (startDate && endDate) {
        const response = await getFilterVehicleReport(cleanedParams);

        if (response?.data?.data) {
          let data = formatResponse(response.data.data);
          setTotalPages(response.data.data?.totalCount);
          setFilterTableData(data);
        } else {
          // console.log('No Data Available');
        }
      }
    } catch (error) {
      // console.log('error', error);
    } finally {
      setLoading(false);
    }
  };

  const debouncedGetFilteredData = useDebounce(getFilteredData, 300);

  useEffect(() => {
    debouncedGetFilteredData();
  }, [selectedFilters, page, itemsPerPage, startDate, endDate]);

  useEffect(() => {
    if (!searchInput) {
      setSearchTrigger(false);
      debouncedGetFilteredData();
    } else if (searchInput && !searchTrigger) {
      // Trigger search when user types (after debounce from SearchBar)
      const searchTimer = setTimeout(() => {
        if (searchInput) {
          handleSearch();
        }
      }, 100);
      return () => clearTimeout(searchTimer);
    }
    if (!selectedFilters) {
      handleSelect({});
    }
  }, [searchInput, selectedFilters]);
  return (
    <>
      <PageWrapper>
        <div style={{ padding: '24px 20px' }}>
          {/* Header: Title on left, Download and Filters buttons on right */}
          <div className="d-flex justify-content-between align-items-center" style={{ marginBottom: '16px' }}>
            <div className="font-inter semi-bold font-med-500-20-24 color-262728">Usage Reports</div>
            <div className="d-flex align-items-center" style={{ gap: '10px' }}>
              <button
                onClick={handleDownload}
                disabled={downloadLoading}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D9D9D9',
                  borderRadius: '4px',
                  padding: '8px 16px',
                  height: '36px',
                  color: '#1A1A1A',
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: 400,
                  cursor: downloadLoading ? 'not-allowed' : 'pointer',
                  opacity: downloadLoading ? 0.6 : 1,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  if (!downloadLoading) {
                    e.currentTarget.style.backgroundColor = '#F9F9F9';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!downloadLoading) {
                    e.currentTarget.style.backgroundColor = '#FFFFFF';
                  }
                }}
              >
                {downloadLoading ? (
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                    style={{ width: '16px', height: '16px', borderWidth: '2px' }}
                  ></span>
                ) : (
                  <RiDownloadLine style={{ fontSize: '16px', color: '#1A1A1A' }} />
                )}
                <span>{downloadLoading ? 'Downloading...' : 'Download'}</span>
              </button>
              <StyledButton
                rightIcon={
                  <RiFilter3Line
                    style={{
                      width: 16,
                      height: 16,
                      color: '#1A1A1A',
                      backgroundColor: '#FFFFFF',
                      marginLeft: 8,
                    }}
                  />
                }
                onClick={() => setOpen(true)}
                className="primary-btn outline font-med-14"
                btnStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D9D9D9 ',
                  color: '#1A1A1A',
                  height: '36px',
                }}
                title={'Filter'}
              />
            </div>
            <DynamicAlertBox
              open={open}
              onClose={closeModel}
              title={'Filter'}
              data={filterData}
              selectedFilters={selectedFilters}
              onSelect={handleSelect}
            />
          </div>

          {/* Controls bar: Search on left, "Data view limited to last 90 days" text, Date Range dropdown on right */}
          <div
            className="d-flex justify-content-between align-items-center"
            style={{ marginBottom: '16px', gap: '1rem' }}
          >
            <div style={{ flex: '1', maxWidth: '418px', height: '36px' }}>
              <SearchBar
                placeholder="Search Vehicle by registration no"
                value={searchInput}
                onChange={(value) => {
                  setSearchInput(value);
                  if (!value) {
                    setSearchTrigger(false);
                    debouncedGetFilteredData();
                  }
                }}
                handleKeyPress={handleSearch}
                size="medium"
                debounceDelay={300}
              />
            </div>
            <div className="d-flex align-items-center" style={{ gap: '1rem' }}>
              <p
                className="text-muted mb-0"
                style={{ fontSize: '14px', color: '#6B7280', whiteSpace: 'nowrap' }}
              >
                Data view limited to last 6 months
              </p>
              <div className="d-flex align-items-center" style={{ gap: '8px' }}>
                <FleetDateAndDatePicker
                  startDateValue={startDate}
                  endDateValue={endDate}
                  handleFilterChange={handleFilterChange}
                  borderRadius="4px"
                  nextDay={false}
                  useMonthRange={true}
                />
              </div>
            </div>
          </div>

          {/* Filter bar */}
          {(searchTrigger ||
            selectedFilters.filter(
              (filter) =>
                filter.value && // Ensure the value exists
                (Array.isArray(filter.value) ? filter.value.length > 0 : true), // If it's an array, it should not be empty
            ).length > 0) && (
            <div className="d-flex flex-wrap align-items-center" style={{ marginBottom: '16px' }}>
              {/* Display searchInput as a filter if it exists */}
              {searchTrigger && (
                <div
                  className="badge bg-light text-dark me-2 d-flex align-items-center"
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #D9D9D9',
                    borderRadius: '16px',
                  }}
                >
                  <span>
                    <strong>Search:</strong> {searchInput}
                  </span>
                  <button
                    className="btn btn-link text-danger ms-2 p-0"
                    onClick={debouncedGetFilteredData} // Clear search input
                    style={{ lineHeight: 1 }}
                  >
                    &times;
                  </button>
                </div>
              )}

              {/* Display other filters */}
              {selectedFilters
                .filter(
                  (filter) =>
                    filter.value && // Ensure the value exists
                    (Array.isArray(filter.value) ? filter.value.length > 0 : true), // If it's an array, it should not be empty
                )
                .map((filter) => (
                  <div
                    key={filter.label} // Use filter.label as the key since filter.value can be an array
                    className="badge bg-light text-dark me-2 d-flex align-items-center"
                    style={{
                      padding: '6px 12px',
                      border: '1px solid #ddd',
                      borderRadius: '16px',
                    }}
                  >
                    <span>
                      <strong>{filter.label === 'dateRange' ? 'Date Range' : filter.label}:</strong>{' '}
                      {filter.label === 'dateRange' ? (
                        <>
                          <span>{filter.value.startDate}</span> - <span>{filter.value.endDate}</span>
                        </>
                      ) : Array.isArray(filter.value) ? (
                        filter.value.map((item: any) => item.label).join(', ') // Join array of labels with commas
                      ) : (
                        filter.value?.label // Display the label property for single value objects
                      )}
                    </span>

                    <button
                      className="btn btn-link text-danger ms-2 p-0"
                      onClick={() => removeFilter(filter)}
                      style={{ lineHeight: 1 }}
                    >
                      &times;
                    </button>
                  </div>
                ))}
            </div>
          )}

          {/* Table */}
          {loading ? (
            <LoaderScreen />
          ) : (
            <DataTable
              data={filterTableData as any}
              showCustomerName={PERMITTED_EMAILS.has(user.email)}
              currentPage={page}
              totalPage={totalPages}
              pageChange={handleNewPageCallback}
              itemsPerPage={itemsPerPage}
              itemsPerPageChange={handleItemsPerPageChange}
              isDateRangeMoreThanOneMonth={
                moment(endDate).diff(moment(startDate), 'days') > 30 ? true : false
              }
            />
          )}
        </div>
      </PageWrapper>
    </>
  );
};

export default CustomerReports;
