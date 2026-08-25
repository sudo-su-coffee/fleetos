import React, { useState, useCallback, useEffect } from "react";
import moment from "moment";
import CustomDataTable from "../../../components/CustomDataTable/CustomDataTable";
import {
  insuranceRenewalColumns,
  InsuranceRenewal,
} from "../../../data/Tabledata";
import { usePagination } from "../../../hooks/useFleet";
import {
  canClearSelectedRows,
  canShowCsvUploadModal,
  setCurrentTab,
  updateSearchText,
  updateSelectedRows,
} from "../../../utils/redux/InsuranceClaims/insuranceClaimsReducer";
import NoResult from "../../NotFound/NoResult";
import { trpc } from "../../../utils/trpc";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { RootState } from "../../../utils/redux/store";
import { fuzzySearch } from "../../../utils/common.functions";

type Props = {};

const InsuranceRenewals = (props: Props) => {
  const location = useLocation();
  const [filter, setFilter] = useState({
    insurance_Reneual: false,
  });
  const insuranceList = trpc.insurance.getAllInsurance.useQuery({
    ...(filter.insurance_Reneual !== false && {
      insurance_renewal: filter.insurance_Reneual,
    }),
  });

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const message = queryParams.get("message") || "";
    const filter = message === "insurance_renewal" ? true : "";
    const type = message === "insurance_renewal" ? "insurance_Reneual" : "";
    setFilter((prev: any) => {
      const newState = {
        ...prev,
        [`${type}`]: filter,
      };
      return newState;
    });
  }, []);

  const currentTab = useSelector(
    (state: RootState) => state.insuranceClaim.currentTab
  );
  const searchText = useSelector(
    (state: RootState) => state.insuranceClaim.searchText
  );
  const isSearching = useSelector(
    (state: RootState) => state.insuranceClaim.isSearching
  );
  const dispatch = useDispatch();

  const empText = () => {
    dispatch(updateSearchText({ searchText: "" }));
  };

  useEffect(() => {
    empText();
  }, []);

  const filteredTableData = useCallback(() => {
    if (isSearching && currentTab === 0) {
      return fuzzySearch(
        searchText,
        insuranceList?.data?.data ?? [],
        function (regex: RegExp, value: any) {
          return regex.test(value.policy_no);
        }
      );
    }
    return filteredInsuranceData(insuranceList);
  }, [insuranceList]);

  const {
    rowsPerPage,
    currentPage,
    order,
    sortField,
    handleChangeRowsPerPage,
    handleSortOrder,
  } = usePagination({
    sortField: "renewalDate",
    order: "asc",
  });

  const filteredInsuranceData = (serviceRequestListing: any) => {
    if (!serviceRequestListing?.data?.data) return [];
    let filteredData = serviceRequestListing?.data?.data;
    return filteredData;
  };

  const handleSelectedRowsChange = useCallback(({ selectedRows }: any) => {
    dispatch(canClearSelectedRows(false));
    dispatch(updateSelectedRows(selectedRows));
  }, []);

  return (
    <div>
      <CustomDataTable
        currentPage={currentPage}
        data={filteredTableData()}
        columns={insuranceRenewalColumns}
        paginationServer={false}
        noDataComponent={<NoResult />}
        defaultSortAsc={false}
        progressPending={insuranceList.isLoading}
        paginationTotalRows={filteredTableData().length}
        sortServer={false}
        onChangeRowsPerPage={handleChangeRowsPerPage}
        selectableRows
        onSelectedRowsChange={handleSelectedRowsChange}
      />
    </div>
  );
};

export default InsuranceRenewals;
