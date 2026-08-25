import { Divider } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import moment from "moment";
import { useCallback, useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import { RiFilter3Line } from "react-icons/ri";
import { useLocation, useNavigate } from "react-router-dom";
import { PROTECTED_ROUTES } from "../../AppRoutes";
import CellBalancingAlert from "../../assets/img/CellBalancingAlert.svg";
import Close from "../../assets/img/close.svg";
import DeepChargingAlert from "../../assets/img/DeepChargingAlert.svg";
import DownloadLine from "../../assets/img/Download_line.svg";
import InsuranceRenewal from "../../assets/img/InsuranceRenewal.svg";
import rcDocumentExpiryImg from "../../assets/img/rcDocumentExpiry.svg";
import vechileOffline from "../../assets/img/vechileOffline.svg";
import vechileWithFault from "../../assets/img/vechileWithFault.svg";
import vechileWithHighBatterytemp from "../../assets/img/vechileWithHighBatterytemp.svg";
import vechileWithLowCharge from "../../assets/img/vechileWithLowCharge.svg";
import vechileWithLowUtilization from "../../assets/img/vechileWithLowUtilization.svg";
import CustomDataTable from "../../components/CustomDataTable/CustomDataTable";
import SearchBar from "../../components/SearchBar/SearchBar";
import StyledButton from "../../components/StyledButton/StyledButton";
import { FlexViewRow } from "../../components/StyledComponents/FlexViewRow";
import { PageWrapper } from "../../components/StyledComponents/PageWrapper";
import { StyledCard } from "../../components/StyledComponents/StyledCard";
import { DarkWrapper, StyledHeader } from "../../components/StyledComponents/StyledHeader";
import { TRANSLATE, trpcSkipBatch } from "../../data/constants";
import { usePagination } from "../../hooks/useFleet";
import { trpc } from "../../utils/trpc";
import { removePvtLtd } from "../AssetAnalytics/utils";
import NoResult from "../NotFound/NoResult";
import BulkUploadModal from "./BulkUpload/BulkUploadModal";
import { getTemplateOfAlert } from "./GetExcelData";
import "./NewAlerts.scss";
import NewAlertFilters from "./NewAlertsFilters/NewAlertFilters";

export default function VehicleAlert() {
  // constants
  const location = useLocation();
  const navigate = useNavigate();

  // states
  const [message, setMessage] = useState("");
  const [tablePage, setTablePage] = useState(1);
  const [labelArray, setLabelArray] = useState<any>([]);
  const [open, setOpen] = useState(false);
  const [isExport, setIsexport] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [totalCount, setTotalCount] = useState(100);
  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState<any>({
    additional_filters: {},
  });
  const [filterLabels, setFilterLabels] = useState<any>({
    additional_filters: {},
  });
  const [currentPath, setCurrentPath] = useState("");
  const [fault, setFault] = useState('')

  // setting the type of alerts
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const message = queryParams.get("message") || "";
    const faultFlag = queryParams.get("isVehicleFault") 
    setMessage(message);
    setFault(faultFlag ?? '')
  }, [location.search]);

 

  useEffect(() => {
    handleLabelDisplay(filterLabels);
  }, [filterLabels]);
  function handleLabelDisplay(data: any) {
    const updatedLabelArray = [];
    if (data?.city?.length > 0) {
      updatedLabelArray.push({ city: `${data?.city.join(" , ")}` });
    }
    if (data?.financer?.length > 0) {
      updatedLabelArray.push({ financer: `${data?.financer.join(" , ")}` });
    }
    if (data?.severity?.length > 0) {
      updatedLabelArray.push({ severity: `${data?.severity.join(" , ")}` });
    }
    if (data?.additional_filters && data?.additional_filters?.time_due) {
      updatedLabelArray.push({
        time_due: `${data?.additional_filters?.time_due[0]} - ${data?.additional_filters?.time_due[1]} days`,
      });
    }
    if (data?.status?.length > 0) {
      updatedLabelArray.push({ status: `${data?.status}` });
    }
    if (data?.additional_filters && data?.additional_filters?.insurance_provider) {
      updatedLabelArray.push({
        insurance_provider: `${data?.additional_filters?.insurance_provider}`,
      });
    }
    if (data?.additional_filters && data?.additional_filters.renewal_status) {
      updatedLabelArray.push({
        renewal_status: `${data?.additional_filters.renewal_status}`,
      });
    }
    if (data?.cust_id && data?.cust_id.length > 0) {
      updatedLabelArray.push({ cust_id: data?.cust_id.join(" , ") });
    }
    if (data?.model_id && data?.model_id.length > 0) {
      updatedLabelArray.push({
        model_id: data?.model_id.join(" , "),
      });
    }
    if (data.tranche && data.tranche.length > 0) {
      updatedLabelArray.push({ tranche: data.tranche });
    }
    if (data.fleet_req_Id && data.fleet_req_Id.length > 0) {
      updatedLabelArray.push({ fleet_req_Id: data?.fleet_req_Id });
    }
    setLabelArray(updatedLabelArray);
  }
  const NewAlertType = useCallback(() => {
    switch (message) {
      case "Vehicles with Low Charge":
        return "LowCharge";
      case "Vehicles with Fault":
        return "VehiclesWithFault";
      case "High Battery Temperature":
        return "HighBatteryTemperature";
      case "Deep Discharge":
        return "DeepDischarge";
      case "Vehicles Offline":
        return "VehicleOffline";
      case "Cell Imbalance Alert":
        return "CellImbalanceAlert";
      case "Insurance Renewals":
        return "InsuranceRenewal";
      case "Low Utilization":
        return "LowUtilization";
      case "RC Renewal":
        return "RCDocumentExpiry";
      default:
        return "VehiclesWithFault"; // or any other default value
    }
  }, [message])();

  const PageImage = useCallback(() => {
    switch (message) {
      case "Vehicles with Low Charge":
        return vechileWithLowCharge;
      case "Vehicles with Fault":
        return vechileWithFault;
      case "High Battery Temperature":
        return vechileWithHighBatterytemp;
      case "Deep Discharge":
        return DeepChargingAlert;
      case "Vehicles Offline":
        return vechileOffline;
      case "Cell Imbalance Alert":
        return CellBalancingAlert;
      case "Insurance Renewals":
        return InsuranceRenewal;
      case "Low Utilization":
        return vechileWithLowUtilization;
      case "RC Renewal":
        return rcDocumentExpiryImg;
      default:
        return undefined; // or any other default value
    }
  }, [message])();

  // tablr config
  const {
    rowsPerPage,
    currentPage,
    handlePageChangeForUseQuery,
    order,
    sortField,
    handleChangeRowsPerPage,
    handleSortOrder,
  } = usePagination({
    
    sortField: "vehicle_id",
    order: "asc",
    initialPage: tablePage,
  });

  // alerts table data
  // @ts-ignore
  const alertData = trpc.alert.getAlertFormData.useQuery(
    {
      limit:rowsPerPage && rowsPerPage > 0 ? rowsPerPage : 50,
      page_no: currentPage,
      sortField: sortField,
      order: order,
      alertType: NewAlertType,
      isVehicleFault:NewAlertType=='VehiclesWithFault' && fault,
      ...filters,
    },
    trpcSkipBatch,
  );

  // @ts-ignore
  const alertDataExport = trpc.alert.getAlertFormData.useQuery(
    {
      limit: totalCount && totalCount > 0 ? totalCount : 50,
      page_no: currentPage,
      sortField: sortField,
      order: order,
      alertType: NewAlertType,
      ...filters,
    },
    trpcSkipBatch,
  );

  // fetching table header
  // @ts-ignore
  const alertHeaderData = trpc.alert.getAlertHeaderData.useQuery(
    {
      alertType: NewAlertType,
    },
    trpcSkipBatch,
  );
  // fetching table filters
  // @ts-ignore
  const filterData = trpc.alert.getAlertFilterData.useQuery(
    {
      alertType: NewAlertType,
    },
    trpcSkipBatch,
  );

  const navigateToVehicleDetails = useCallback(
    (vehicleId: string) => {
      const vehicleDetailsUrl = PROTECTED_ROUTES.VehicleDetails.path.replaceAll(":vehicleId", vehicleId);
      navigate(vehicleDetailsUrl);
    },
    [navigate],
  );

  // handles formatting cell values in table
  function getRowValue(key: any, row: any) {
    if (!row) return "--";
    const hasDot = key.includes(".");
    if (hasDot) {
      const remainingKey = key.split(".").slice(1).join(".");
      const firstKey = key.split(".")[0];
      const innerRow = row[firstKey];
      return getRowValue(remainingKey, innerRow);
    } else {
      return row[key];
    }
  }

  // table columns
  function convertToFinalFormat(inputArray: any) {
    // columns for Vehicles Offline if not fetched from backend
    if (inputArray?.length === 0 && message === "Vehicles Offline") {
      const columns = [
        {
          name: "Vehicle Id",
          selector: (row: any) => row?.vehicle_id,
          width: "180px",
          sortable: true,
          compact: true,
          center: true,
          wrap: true,
          sortField: "vehicle_id",
        },
        {
          name: "Registration No",
          selector: (row: any) => row?.vehicle?.reg_no,
          width: "180px",
          sortable: true,
          compact: true,
          center: true,
          wrap: true,
          sortField: "vehicle.reg_no",
        },
        {
          name: "Make & Model",
          selector: (row: any) => row?.vehicle?.vehicleModelDetails?.model_name,
          width: "150px",
          sortable: true,
          compact: true,
          center: true,
          wrap: true,
          sortField: "vehicle.vehicleModelDetails.model_name",
        },
        {
          name: "Category",
          selector: (row: any) => row?.vehicle?.vehicleModelDetails?.vehicle_category,
          width: "150px",
          sortable: false,
          compact: true,
          center: true,
          wrap: true,
        },
        {
          name: "City",
          selector: (row: any) => row?.vehicle?.city,
          width: "150px",
          sortable: true,
          compact: true,
          center: true,
          wrap: true,
          sortField: "vehicle.city",
        },
        {
          name: "Customer",
          selector: (row: any) => row?.vehicle?.customerDetails?.org_name,
          width: "200px",
          sortable: true,
          compact: true,
          center: true,
          wrap: true,
          sortField: "vehicle.customerDetails.org_name",
        },
        {
          name: "Lender",
          selector: (row: any) =>
            row?.vehicle?.fleetRequestDetails?.fleetRequestsLenderConvenants?.lender_name,
          width: "200px",
          sortable: true,
          compact: true,
          center: true,
          wrap: true,
          sortField: "vehicle.fleetRequestDetails.fleetRequestsLenderConvenants.lender_name",
        },
        // {
        //   name: "Days Offline",
        //   selector: (row: any) => row?.offline_days,
        //   width: "120px",
        //   sortable: false,
        //   compact: true,
        //   center: true,
        //   wrap: true,
        // },
        // {
        //   name: "Last SOC",
        //   selector: (row: any) => row?.additional_fields?.last_soc,
        //   width: "120px",
        //   sortable: false,
        //   compact: true,
        //   center: true,
        //   wrap: true,
        // },
      ];
      return columns;
    } else {
      return inputArray?.map((item: any) => {
        return {
          name: item.column_name,
          selector: (row: any) => getRowValue(item.value, row) ?? "--",
          sortable: item.value.startsWith("additional_fields") ? false : true,
          // width: "auto",
          minWidth: "160px",
          compact: true,
          center: true,
          sortField: item.value,
          omit: message ==='Insurance Renewals' && item?.column_name ==='Time Due',
          wrap: true,
          cell: (row: any) => (
            <div
              className={`w-100 
                ${
                  ""
                  // item.column_name === "Customer" && "text-left"
                }
              `}
              style={{ padding: "0px 0.2rem" }}
            >
              {getRowValue(item.value, row) ? (
                item.column_name === "VIN" && row.alert_type === "RCDocumentExpiry" ? (
                  <span onClick={() => navigateToVehicleDetails(row.vehicle_id)}>
                    {getRowValue(item.value, row)}
                  </span>
                ) : item.column_name === "Customer" ? (
                  removePvtLtd(getRowValue(item.value, row))
                ) : item.column_name === "Time Stamp" || item.column_name === "Vehicle Start Service" ? (
                  moment(getRowValue(item.value, row)).format("h:mm A - DD/MM/YYYY ")
                ) : (
                  `${getRowValue(item.value, row)}`
                )
              ) : (
                "--"
              )}
            </div>
          ),
        };
      });
    }
  }

  const columnArray = convertToFinalFormat(alertData?.data?.page_data);

  // refetching the export data
  const refetchExport = async () => {
    await alertDataExport.refetch();
  };

  const ListArray = async (data: any, message: string) => {
    refetchExport();
    const mapData = getTemplateOfAlert(message);
    if (mapData) {
      const res = mapData(data);
      return res;
    } else {
      return [];
    }
  };

  // downloads the table data as excel sheet
  const exportToExcel = (dataArray: any) => {
    const keys = dataArray?.length > 0 ? Object.keys(dataArray[0]) : [];
    if (keys.length === 0) {
      return;
    }
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet("Sheet1");
    const headerRow = worksheet.addRow(keys);
    headerRow.font = { bold: true };
    dataArray.forEach((item: any) => {
      const rowValues = keys.map((key) => item[key]);
      worksheet.addRow(rowValues);
    });
    const fileName = `${message} Details.xlsx`;
    workbook.xlsx.writeBuffer().then((buffer) => {
      saveAs(new Blob([buffer], { type: "application/octet-stream" }), fileName);
    });
    setIsexport(false);
  };

  // download excel
  const handleExportToExcel = async () => {
    const Lisst = await ListArray(alertDataExport?.data?.data ?? [], message);
    exportToExcel(Lisst);
    setIsexport(false);
  };

  // modal controls
  function handleOpenFilter() {
    setOpen(!open);
  }
  const CloseModal = () => {
    setOpen(false);
  };

  const handleSort = async (column: TableColumn<any>, sortDirection: "asc" | "desc") => {
    column.sortField && handleSortOrder(column.sortField, sortDirection);
  };

  const removeFilter = async (keyToRemove: string) => {
    if (keyToRemove === "insurance_provider") {
      keyToRemove = "additional_filters.insurance_provider";
    }

    if (keyToRemove === "time_due") {
      keyToRemove = "additional_filters.time_due";
    }

    if (keyToRemove === "renewal_status") {
      keyToRemove = "additional_filters.renewal_status";
    }

    if (keyToRemove === "alert_severity") {
      keyToRemove = "alert_severity";
    }

    if (keyToRemove === "last_soc") {
      keyToRemove = "additional_filters.last_soc";
    }

    if (keyToRemove === "min_cell_voltage") {
      keyToRemove = "additional_filters.min_cell_voltage";
    }

    if (keyToRemove === "idle_days") {
      keyToRemove = "additional_filters.idle_days";
    }

    if (keyToRemove === "offline_days") {
      keyToRemove = "additional_filters.offline_days";
    }

    if (keyToRemove === "current_odometer") {
      keyToRemove = "additional_filters.current_odometer";
    }

    if (keyToRemove === "last_month_usage_km") {
      keyToRemove = "additional_filters.last_month_usage_km";
    }

    await setFilters((prevFilter: any) => {
      const updatedFilter = { ...prevFilter };
      const keys = keyToRemove.split(".");
      let currentObject = updatedFilter;

      for (let i = 0; i < keys.length - 1; i++) {
        currentObject = currentObject[keys[i]];
      }

      delete currentObject[keys[keys.length - 1]];

      return updatedFilter;
    });

    await setFilterLabels((prevFilter: any) => {
      const updatedFilter = { ...prevFilter };
      const keys = keyToRemove.split(".");
      let currentObject = updatedFilter;

      for (let i = 0; i < keys.length - 1; i++) {
        currentObject = currentObject[keys[i]];
      }

      delete currentObject[keys[keys.length - 1]];

      return updatedFilter;
    });

    setLabelArray((prev: any) => prev.filter((filter: any) => filter !== keyToRemove));

    alertData.refetch();
  };

  // set filters and the corresponsing labels
  const handleData = (data: any, lables: any) => {
    setFilters(data);
    setFilterLabels(lables);
  };

  // fetch alert data if the search text is changed
  useEffect(() => {
    alertData.refetch();
  }, [searchText]);

  // set the total row count of alert data
  useEffect(() => {
    setTotalCount(alertData?.data?.meta_data?.count);
  }, [alertData]);
  useEffect(() => {
    const modifiedString = message.replace(/ /g, "_");
    setCurrentPath(modifiedString);
  }, [message]);
  return (
    <PageWrapper style={{ background: "#fff" }}>
      {message?.length > 0 ? (
      <>

      <DarkWrapper style={{ background: "#fff" }}>
        <div className="d-flex gap-3">
          <StyledCard className="NewAlerts-card mb-0 py-2 px-2">
            <img src={PageImage} alt="" />
          </StyledCard>
          <StyledHeader className="mb-0 d-flex align-items-center">{message}</StyledHeader>
        </div>
        {/* search and download for Insurance Renewal */}
        <div className="d-flex justify-content-between align-items-center full-width pt-3 px-0">
          {message === "Insurance Renewals" ? (
            <SearchBar
              placeholder="Search by Registration No or Vehicle Id..."
              handleChange={(text: string) => {
                setFilters((prevData: any) => ({
                  ...prevData,
                  searchText: text,
                }));
                setFilterLabels((prevData: any) => ({
                  ...prevData,
                  searchText: text,
                }));
                setSearchText(text.toUpperCase());
              }}
              className="m-0"
              handleKeyPress={(event: React.KeyboardEvent<HTMLInputElement>) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                }
              }}
            />
          ) : null}
          {message === "Insurance Renewals" ? (
            <StyledButton
              style={{ display: "block", margin: "1rem", float: "right" }}
              title=""
              btnStyle={{
                backgroundColor: "#fff",
                padding: "7px 15px",
              }}
              onClick={() => {
                setIsexport(true);
                handleExportToExcel();
              }}
              leftIcon={<img src={DownloadLine} alt="DownloadLine" />}
            />
          ) : null}
        </div>
        <FlexViewRow className="gap-2 py-4 justify-content-start">
          {alertHeaderData.isFetching || alertHeaderData.isLoading ? (
            <StyledCard
              className={`dashboard-card   w-100 d-flex flex-column justify-content-center w-100 align-items-center px-4 p-3 gap-3 mb-0`}
            >
              <CircularProgress color="inherit" />
            </StyledCard>
          ) : (
            alertHeaderData?.data?.map((card: any, index: any): any => {
              return card?.header_name !== "Average Offline Days" && <StyledCard
                key={index}
                className={`dashboard-card ${
                  card?.header_data?.length === 1 && "newcard-max"
                }  w-100 d-flex flex-column justify-content-between align-items-start px-4 p-3 gap-3 mb-0`}
              >
                <div
                  className="ServiceDue_card_text"
                  style={message === "Low Utilization" ? { fontWeight: 600, fontSize: "14px" } : {}}
                >
                  {card?.header_name}
                </div>
                {card?.header_data?.length === 1 ? (
                  <div className="ServiceDue_card_value">{card?.header_data[0]?.value}</div>
                ) : (
                  <div className="d-flex justify-content-between w-100">
                    {card?.header_data.map((card: any, index: number): any => (
                      <div className="d-flex justify-content-between" key={index}>
                        <StyledCard
                          style={{
                            background: "#DFEDF1",
                          }}
                          className="d-flex flex-column justify-content-between align-items-start px-4 p-3 gap-3 mb-0"
                        >
                          <div className="ServiceDue_card_text">{card?.name}</div>
                          <div className="ServiceDue_card_value">{card?.value}</div>
                        </StyledCard>
                        {message === "Low Utilization" && index < 2 && (
                          <Divider
                            orientation="vertical"
                            style={{
                              margin: "15px 15px",
                              height: "50%",
                              backgroundColor: "rgba(85, 85, 85, 0.5)",
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </StyledCard>
})
          )}
        </FlexViewRow>

        <FlexViewRow>
          <div
            style={{
              width: "100%",
              gap: "1.5rem",
              border: "1px solid #E9E9E9",
              borderRadius: "6px",
            }}
            className="mb-0 mt-3 w-100 vehicle-table-container"
          >
            <div className="">
              <div className="d-flex" style={{ float: "left" }}>
                {message === "Insurance Renewals" ? (
                  <StyledButton
                    style={{ display: "block", margin: "1rem", marginRight: 0 }}
                    title="Bulk Upload"
                    onClick={() => {
                      setUploadModalOpen(true);
                    }}
                  />
                ) : null}
                <StyledButton
                  style={{ display: "block", margin: "1rem" }}
                  title="Filter"
                  leftIcon={
                    <RiFilter3Line
                      style={{
                        width: 16,
                        height: 16,
                        color: "#fff",
                        marginRight: 8,
                      }}
                    />
                  }
                  onClick={() => handleOpenFilter()}
                />
              </div>
              {message !== "Insurance Renewals" ? (
                <StyledButton
                  style={{ display: "block", margin: "1rem", float: "right" }}
                  title=""
                  btnStyle={{
                    backgroundColor: "#fff",
                    padding: "7px 15px",
                  }}
                  onClick={() => {
                    setIsexport(true);
                    handleExportToExcel();
                  }}
                  leftIcon={<img src={DownloadLine} alt="DownloadLine" />}
                />
              ) : null}
              <div className="d-flex gap-3 py-2" style={{ flexWrap: "wrap" }}>
                {labelArray.map((filter: any, index: any) =>
                  Object.entries(filter).map(
                    ([key, value]) =>
                      value && (
                        <div
                          key={index}
                          className="p-2 d-flex gap-2  align-items-center"
                          style={{
                            borderRadius: "16px",
                            background: "#F5F8FC",
                            border: "1px solid #CCE8ED",
                          }}
                        >
                          <div style={{ fontSize: "14px", color: "#555459" }}>
                            {TRANSLATE[`${key}`] ? TRANSLATE[`${key}`] : key}:
                          </div>
                          <div
                            style={{
                              color: "#005C8F",
                              fontWeight: "600",
                              fontSize: "14px",
                            }}
                          >
                            {` ${value}`}
                          </div>

                          <div onClick={() => removeFilter(key)}>
                            <img src={Close} alt="Close icon" />
                          </div>
                        </div>
                      ),
                  ),
                )}
              </div>
            </div>

            <CustomDataTable
              currentPage={tablePage}
              customClass={`variant-3 ${alertData?.data?.meta_data?.count === 0 ? "no-data" : ""}`}
              data={alertData?.data?.data ?? []}
              paginationServer={true}
              defaultSortAsc={true}
              progressPending={alertData.isFetching || alertData.isLoading}
              paginationTotalRows={alertData?.data?.meta_data?.count || 0}
              paginationPerPage={rowsPerPage}
              onSort={handleSort}
              sortServer
              onChangeRowsPerPage={handleChangeRowsPerPage}
              onChangePage={(val: number) => handlePageChangeForUseQuery(val)}
              columns={columnArray ?? []}
              // onRowDoubleClicked={handleRowClick}
              noDataComponent={<NoResult />}
            />
          </div>
        </FlexViewRow>
      </DarkWrapper>
      <NewAlertFilters
        show={open}
        onClose={CloseModal}
        onData={handleData}
        filterUpdate={filters}
        labelUpdate={filterLabels}
        filter={
          // getFilterables()
          filterData.data || []
        }
        dateRangeForInsuranceRenewal={message === "Insurance Renewals"}
      />
      <BulkUploadModal
        show={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        handleRefetch={() => alertData.refetch()}
      />
      </>) : (
        <div className="d-flex justify-content-center flex-column  align-items-center" style={{height: '80vh'}}>
          <h4>Please select an alert from the dashboard</h4>
          <StyledButton
            title="Go to Dashboard"
            onClick={() => navigate(PROTECTED_ROUTES.Dashboard.path)}
          />
        </div>
      )}
     
    </PageWrapper>
  );
}
