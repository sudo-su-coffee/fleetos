import { useNavigate } from "react-router-dom";
import CustomDataTable from "../../../components/CustomDataTable/CustomDataTable";
import PageHeader from "../../../components/PageHeader/PageHeader";
import { PageWrapper } from "../../../components/StyledComponents/PageWrapper";
import {
  DarkWrapper,
  StyledHeader,
} from "../../../components/StyledComponents/StyledHeader";
import { usePagination } from "../../../hooks/useFleet";
import excel from "../../../assets/img/excel.svg";
import { TableColumn } from "react-data-table-component";
import StyledButton from "../../../components/StyledButton/StyledButton";
import {
  CustomerDetailsOutput,
  FleetCustomerColumns,
  FleetCustomerType,
} from "../../../data/Tabledata";
import { PROTECTED_ROUTES } from "../../../AppRoutes";
import { trpc } from "../../../utils/trpc";
import NoResult from "../../NotFound/NoResult";
import CustomerSearchBar from "./AddCustomer/CustomerSearchBar/CustomerSearchBar";
import "./FleetCustomer.scss";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import { useState, useEffect } from "react";
type Props = {
  getPermissions: any;
};
const FleetCustomer = ({ getPermissions }: Props) => {
  const accessiblePermissions = getPermissions("Customers");
  const [tablePage, setTablePage] = useState(1);

  function hasPermission(permissionName: string): boolean {
    return accessiblePermissions.includes(permissionName);
  }
  const [filter, setFilter] = useState({
    searchText: "",
  });

  const handleSort = async (
    column: TableColumn<CustomerDetailsOutput>,
    sortDirection: "asc" | "desc"
  ) => {
    column.sortField && handleSortOrder(column.sortField, sortDirection);
  };

  const {
    rowsPerPage,
    currentPage,
    handlePageChange,
    handlePageChangeForUseQuery,
    order,
    sortField,
    handleChangeRowsPerPage,
    handleSortOrder,
  } = usePagination({
    sortField: "cust_id",
    order: "desc",
    initialPage: tablePage,
  });

  const CustomerList = trpc.customer.fetchCustomersList.useQuery({
    limit: rowsPerPage,
    page_no: currentPage,
    sortField: sortField,
    order: order,
    ...(filter.searchText !== "" && { searchText: filter.searchText }),
  });

  const FleetCustomerListExport: FleetCustomerType[] =
    CustomerList?.data?.data?.data?.map((item: any) => {
      return {
        "Customer ID": item.customer_code ?? "--",
        Organization: item.org_name ?? "--",
        "2W Fleet Size":
          item?.existing_fleet?.existing_2w_fleet_size &&
          item?.existing_fleet?.existing_2w_fleet_size !== ""
            ? item?.existing_fleet?.existing_2w_fleet_size
            : "--",
        "3W Fleet Size":
          item?.existing_fleet?.existing_3w_fleet_size &&
          item?.existing_fleet?.existing_3w_fleet_size !== ""
            ? item?.existing_fleet?.existing_3w_fleet_size
            : "--",
        "4W Fleet Size":
          item?.existing_fleet?.existing_4w_fleet_size &&
          item?.existing_fleet?.existing_4w_fleet_size !== ""
            ? item?.existing_fleet?.existing_4w_fleet_size
            : "--",
      };
    });

  useEffect(() => {
    CustomerList.refetch();
  }, []);

  const exportToExcel = (dataArray: FleetCustomerType[]) => {
    const keys =
      FleetCustomerListExport?.length > 0
        ? Object.keys(FleetCustomerListExport[0])
        : [];

    if (keys.length === 0) {
      // Handle the case where AlertExport is empty
      console.error("FleetCustomerListExport is empty");
      return;
    }
    // Create a new workbook
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet("Sheet1");

    // Add header row
    const headerRow = worksheet.addRow(keys);
    headerRow.font = { bold: true };

    // Add data rows
    dataArray.forEach((person: any) => {
      const rowValues = keys.map((key) => person[key]);
      worksheet.addRow(rowValues);
    });

    // Save workbook to a file
    const fileName = "Fleet Customer List.xlsx";
    workbook.xlsx.writeBuffer().then((buffer) => {
      saveAs(
        new Blob([buffer], { type: "application/octet-stream" }),
        fileName
      );
    });
  };

  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate(PROTECTED_ROUTES.AddCustomer.path);
  };

  const handleSetRoute = (value: any) => {
    navigate(PROTECTED_ROUTES.FleetCustomerDetail.path.replaceAll(":id", value.cust_id));
  };

  const filterDataHandler = (filter: string, type: string) => {
    setFilter((prev) => {
      const newState = {
        ...prev,
        [`${type}`]: filter,
      };
      return newState;
    });
  };

  const handleDataFilter = (filter: string, type: string) => {
    filterDataHandler(filter, type);
  };

  return (
    <PageWrapper>
      <PageHeader hideFirst={true} />
      <DarkWrapper>
        <div className="FleetCustomer_header">
          <div className="header">Customers</div>
          <div className="FleetCustomer_header_search">
            <div className="FleetCustomerSearchBar">
              <CustomerSearchBar
                placeholder="Search..."
                handleChange={(filter: string) => {
                  handleDataFilter(filter, "searchText");
                }}
                handleKeyPress={(
                  event: React.KeyboardEvent<HTMLInputElement>
                ) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                  }
                }}
              />
            </div>
            {hasPermission("Add Customer") ? (
              <StyledButton
                title="Add Customer"
                btnStyle={{
                  border: "none",
                  color: "#fff",
                  background: "#125EAF",
                  borderRadius: "4px",
                  padding: "8px 16px",
                  marginBottom: "17px",
                }}
                onClick={() => handleButtonClick()}
              />
            ) : (
              ""
            )}
            <StyledButton
              title="Download"
              btnStyle={{
                border: "1px solid #005C8F",
                color: "#005C8F",
                background: "transparent",
                borderRadius: "4px",
                padding: "6.5px 8px",
              }}
              btnWrapperClass="Customer-Export-btnn"
              onClick={() => exportToExcel(FleetCustomerListExport)}
              leftIcon={
                <img
                  src={excel}
                  alt=""
                  style={{ height: "1.2rem", marginRight: "0.5rem" }}
                />
              }
            />
          </div>
        </div>

        <CustomDataTable
          currentPage={currentPage}
          paginationTotalRows={CustomerList?.data?.data?.totalRows ?? 0}
          paginationPerPage={rowsPerPage}
          onSort={handleSort}
          sortServer
          onChangeRowsPerPage={handleChangeRowsPerPage}
          onChangePage={(val: number) => handlePageChangeForUseQuery(val)}
          data={CustomerList?.data?.data?.data ?? []}
          progressPending={CustomerList.isLoading}
          paginationServer={true}
          defaultSortAsc={true}
          noDataComponent={<NoResult />}
          onRowDoubleClicked={
            hasPermission("View Customer Detail") ? handleSetRoute : () => {}
          }
          columns={FleetCustomerColumns}
        />
      </DarkWrapper>
    </PageWrapper>
  );
};

export default FleetCustomer;
