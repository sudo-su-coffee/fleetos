import React, { useCallback, useMemo,useEffect } from "react";
import CustomDataTable from "../../../components/CustomDataTable/CustomDataTable";
import {
  InsuranceClaimsColumns,
  InsuranceClaimType,
} from "../../../data/Tabledata";
import { usePagination } from "../../../hooks/useFleet";
import { trpc } from "../../../utils/trpc";
import { InsuranceClaimFilter, Value } from "./InsuranceClaimFilter";
import {
  changeTab,
  canImportCsv,
  updateSelectedRows,
  canSendToIp,
  canClearSelectedRows,updateSearchText,
} from "../../../utils/redux/InsuranceClaims/insuranceClaimsReducer";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../utils/redux/store";
import { fuzzySearch } from "../../../utils/common.functions";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { PROTECTED_ROUTES } from "../../../AppRoutes";
import NoResult from "../../NotFound/NoResult";
import "./InsuranceClaim.scss";

type Props = {};

const InsuranceClaims = (props: Props) => {

  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const selectedTab = useSelector(
    (state: RootState) => state.insuranceClaim.selectedTab
  );
  const clearSelectedRows = useSelector(
    (state: RootState) => state.insuranceClaim.clearSelectedRows
  );

  const dispatch = useDispatch();
  const isSearching = useSelector((state: RootState) => state.insuranceClaim.isSearching);
  const searchText = useSelector((state: RootState) => state.insuranceClaim.searchText);
  const currentTab = useSelector((state: RootState) => state.insuranceClaim.currentTab);

  const insuranceList = trpc.insurance.getAllInsuranceClaims.useQuery(
    { status: selectedTab },
    { enabled: !isSearching }
  );

  const filteredTableData = useCallback(() => {
    if (isSearching && currentTab === 1) {
      return fuzzySearch(searchText, insuranceList?.data?.data ?? [], function (regex: RegExp, value: any) {
        return regex.test(value.reg_no) || regex.test(value.policy_no);
      })
    }
    return filteredInsuranceData(insuranceList?.data?.data);
  }, [insuranceList?.data?.data, isSearching, searchText]);


  const empText =() => {
    dispatch(updateSearchText({ searchText: "" }))
  }

  useEffect(() => {
    if (selectedTab) {
      insuranceList.refetch();
    }
    empText();
  }, [selectedTab]);

  const {
    // rowsPerPage,
    currentPage,
    // order,
    // sortField,
    handleChangeRowsPerPage,
    // handleSortOrder,
  } = usePagination({
    sortField: "renewalDate",
    order: "asc",
  });

  const filteredInsuranceData = (
    insuranceClaimsListing: any,
  ) => {
    if (!insuranceClaimsListing) return [];
    return insuranceClaimsListing;
  };
  const insuranceClaimFilter = useMemo(
    () => [
      {
        value: "New",
        label: "New",
      },
      { value: "Pending", label: "Pending" },
      { value: "Sent to IP", label: "Sent To IP" },
      { value: "Claimed", label: "Claimed" },
      { value: "Rejected", label: "Rejected" },
      { value: "All", label: "All" },
    ],
    []
  );

  function handleInsuranceClaimFilterChange(value: Value) {
    dispatch(changeTab(value.value));
    dispatch(canImportCsv({ expected: "Sent to IP", got: value.value }));
    dispatch(canSendToIp({ expected: "Pending", got: value.value }));
    dispatch(updateSelectedRows([]));
  }
  const handleSelectedRowsChange = useCallback(({ selectedRows }: any) => {
    dispatch(canClearSelectedRows(false));
    dispatch(updateSelectedRows(selectedRows));
  }, []);

  const handleRowClick = (rowData: InsuranceClaimType) => {
    queryClient.invalidateQueries(["modalDetails"]);
    navigate(
      PROTECTED_ROUTES.InsuranceSummary.path.replaceAll(":id", rowData.id.toString())
    );
  };

  return (
    <>
      <InsuranceClaimFilter
        defaultValue={selectedTab}
        values={insuranceClaimFilter}
        onChange={handleInsuranceClaimFilterChange}
      />
      <CustomDataTable
       className="fleetTable"
        currentPage={currentPage}
        data={filteredTableData()}
        columns={InsuranceClaimsColumns}
        paginationServer={false}
        defaultSortAsc={false}
        progressPending={insuranceList.isLoading}
        noDataComponent={<NoResult/>}
        paginationTotalRows={filteredTableData().length}
        sortServer={false}
        onChangeRowsPerPage={handleChangeRowsPerPage}
        selectableRows
        onRowClicked={handleRowClick}
        onSelectedRowsChange={handleSelectedRowsChange}
        clearSelectedRows={clearSelectedRows}
      />
    </>
  );
};

export default InsuranceClaims;
