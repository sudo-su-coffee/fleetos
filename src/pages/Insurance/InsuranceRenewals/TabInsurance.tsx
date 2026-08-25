import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import React, { Component, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import "./TabInsurance.scss";
import StyledButton from "../../../components/StyledButton/StyledButton";
import SearchBar from "../../../components/SearchBar/SearchBar";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../utils/redux/store";
import toast from "react-hot-toast";
import { trpc } from "../../../utils/trpc";
import { CSVDownload } from "react-csv";
import useFileUpload from "react-use-file-upload";
import styled from "styled-components";
import {
  canClearSelectedRows,
  canShowCsvUploadModal,
  setCurrentTab,
  updateSearchText,
  updateSelectedRows,
} from "../../../utils/redux/InsuranceClaims/insuranceClaimsReducer";
import * as Papa from "papaparse";

type Item = {
  tabTitle: string;
  component: React.ComponentType;
  disable?: boolean;
};

const UploadButton = StyledButton;

function UploadCsv() {
  const dispatch = useDispatch();
  return (
    <div>
      <UploadButton
        onClick={() => dispatch(canShowCsvUploadModal(true))}
        title={"Update from CSV"}
      />
    </div>
  );
}

type Props = {
  items?: Item[];
  tabGroupClassName?: string;
  accessiblePermissions?: any;
};

function isRowSelectedGuard(data: any[]) {
  if (data.length) return true;
  toast.error("Please select at least one row");
  return false;
}

interface ExportToCsvButtonProps {
  shouldUpdateStatus?: boolean;
  updateStatusTo?: string;
  shouldDownload?: boolean;
  text?: string;
}
function ExportButton(props: ExportToCsvButtonProps) {
  const selectSelectedRows = useSelector(
    (state: RootState) => state.insuranceClaim.selectedRows
  );
  const dispatch = useDispatch();
  const utils = trpc.useContext();
  const ids = selectSelectedRows.map((each) => each.ins_claim_id);
  const [csvMade, setCsvMade] = React.useState<any>(null);
  const data: any = { ins_claim_ids: ids };
  if (props.shouldUpdateStatus) data.status = props.updateStatusTo;

  const mutateClaimStatus = trpc.insurance.updateClaimStatus.useMutation();

  const handleExport = React.useCallback(async () => {
    setCsvMade(null);
    if (isRowSelectedGuard(selectSelectedRows)) {
      try {
        const _data = await mutateClaimStatus.mutateAsync(data);
        dispatch(canClearSelectedRows(true));
        dispatch(updateSelectedRows([]));
        if (props.shouldUpdateStatus) toast.success("Row status updated");
        utils.insurance.invalidate();
        if (props.shouldDownload) {
          setCsvMade(_data.data);
        }
      } catch (err) {
        toast.error("something went wrong...");
      }
    }
  }, [selectSelectedRows]);

  return (
    <>
      <StyledButton
        // rightIcon={eachItem.rightIcon}
        onClick={handleExport}
        className="width-140 tranparent clr"
        title={props.text ?? "Export"}
        loading={mutateClaimStatus.isLoading}
      />
      {csvMade && <CSVDownload data={csvMade} target="_blank" />}
    </>
  );
}

function ExportButtonRenewal(props: ExportToCsvButtonProps) {
  const selectSelectedRows = useSelector(
    (state: RootState) => state.insuranceClaim.selectedRows
  );
  const dispatch = useDispatch();
  const [csvMade, setCsvMade] = React.useState<any>(null);

  const handleExport = React.useCallback(async () => {
    setCsvMade(null);
    if (isRowSelectedGuard(selectSelectedRows)) {
      try {
        dispatch(canClearSelectedRows(true));
        dispatch(updateSelectedRows([]));
        if (props.shouldUpdateStatus) toast.success("Row status updated");
        if (props.shouldDownload) {
          setCsvMade(selectSelectedRows);
        }
      } catch (err) {
        toast.error("something went wrong...");
      }
    }
  }, [selectSelectedRows]);

  return (
    <>
      <StyledButton
        // rightIcon={eachItem.rightIcon}
        onClick={handleExport}
        className="width-140 tranparent clr"
        title={props.text ?? "Export"}
      />
      {csvMade && <CSVDownload data={csvMade} target="_blank" />}
    </>
  );
}

const TabInsurance = ({
  items,
  tabGroupClassName,
  accessiblePermissions,
}: Props) => {
  const shouldImportCsv = useSelector(
    (state: RootState) => state.insuranceClaim.shouldImportCsv
  );
  const shouldSendToIp = useSelector(
    (state: RootState) => state.insuranceClaim.shouldSendToIp
  );
  const selectedTab = useSelector(
    (state: RootState) => state.insuranceClaim.selectedTab
  );
  const currentTab = useSelector(
    (state: RootState) => state.insuranceClaim.currentTab
  );
  const dispatch = useDispatch();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    dispatch(setCurrentTab(newValue));
  };
  const handleSearchChange = (value: string) => {
    if (value.trim()) {
      dispatch(updateSearchText({ searchText: value.trim() }));
    } else {
      dispatch(
        updateSearchText({ searchText: value.trim(), isSearching: false })
      );
    }
  };

  // const handlePopupDataArray = (data:any) =>{
  //   const exportINsuranseRenual = data;
  // }
  function hasPermission(permissionName: string): boolean {
    if (accessiblePermissions && Array.isArray(accessiblePermissions)) {
      return accessiblePermissions.includes(permissionName);
    }
    return false; // Return false if accessiblePermissions is not defined or not an array.
  }
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Tabs
          className={`tabClass ${tabGroupClassName ?? ""}`}
          value={currentTab}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          {items?.map((eachItem, index) => (
            <Tab
              label={eachItem.tabTitle}
              {...a11yProps(index)}
              disabled={eachItem.disable}
            />
          ))}
        </Tabs>
        <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
          <SearchBar
            style={{ width: "500px!important" }}
            placeholder={
              currentTab === 1
                ? "Search by Typing VRN no. or Policy no."
                : currentTab === 0
                ? "Search by Policy No."
                : "unknown search"
            }
            handleChange={handleSearchChange}
            handleKeyPress={(event: React.KeyboardEvent<HTMLInputElement>) => {
              if (event.key === "Enter") {
                event.preventDefault();
              }
            }}
          />

          {currentTab === 1 && hasPermission("Export Insurance Claims") ? (
            <ExportButton
              shouldUpdateStatus={selectedTab === "New"}
              updateStatusTo="Pending"
              shouldDownload={true}
            />
          ) : currentTab === 0 && hasPermission("Export Renewals") ? (
            <ExportButtonRenewal
              shouldUpdateStatus={selectedTab === "New"}
              updateStatusTo="Pending"
              shouldDownload={true}
            />
          ) : (
            ""
          )}
          {shouldSendToIp && hasPermission("Export Insurance Claims") ? (
            <ExportButton
              text={"Send to IP"}
              shouldUpdateStatus
              updateStatusTo="Sent to IP"
            />
          ) : (
            ""
          )}
          {shouldImportCsv && hasPermission("Export Insurance Claims") ? (
            <UploadCsv />
          ) : (
            ""
          )}
        </div>
      </div>
      {items?.map(({ component: Component }, index) => (
        <TabPanel value={currentTab} index={index}>
          <Component />
        </TabPanel>
      ))}
    </>
  );
};

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      className="tabpanel"
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 4 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

export default TabInsurance;
