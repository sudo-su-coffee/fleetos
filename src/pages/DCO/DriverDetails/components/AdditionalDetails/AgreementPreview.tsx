import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { CircularProgress } from "@mui/material";
import { FlexViewRow } from "../../../../../components/StyledComponents/FlexViewRow";
import PDFViewer from "../../../../../components/PDFViewer";
import "./AgreementPreview.scss";
import toast from "react-hot-toast";
import { axiosService } from "../../../../../utils/api/axios";
import { TRANSLATE } from "../../../../../data/constants";
import { isEmpty } from "../../../../../utils/common.functions";

const AgreementPreview = (props: {
  driver_id: number,
}) => {
  const { driver_id } = props;

  // states
  const [loading, setLoading] = useState<boolean>(false);
  const [driverLeaseDetails, setDriverLeaseDetails] = useState<any>(null);

  // fetch driver data once component mounts
  useEffect(() => {
    fetchDriverData();
  }, [driver_id]);

  // fetch data
  const fetchDriverData = useCallback(async () => {
    setLoading(true);
    try {
      const apiUrl = '/driver-details/getDriverById';

      const response = await axiosService.get(
        apiUrl,
        {
          params: {
            driver_id: driver_id,
          },
          withCredentials: true,
        }
      );
      // on success
      if(response.status === 200 && response?.data?.Driver) {
        setLoading(false);
        setDriverLeaseDetails(response?.data?.Driver?.LeeseTerms?.[0]);
      }
    } catch(err: any) {
      setLoading(false);
      toast.error(err?.response?.err?.message || "Something went wrong!");
    }
  }, [driver_id]);

  return (
    <FlexViewRow className="justify-content-start gap-4 mx-2 w-100">
      <div className="agreement-card w-100">
        {driverLeaseDetails?.DriverContractEsign?.map((esignLink: any, index: number) => {
          const contractPath = driverLeaseDetails?.DriverContractEsign?.[index]?.DriverContractEsignDetails?.[0]?.status === "SUCCESS" ?
                  driverLeaseDetails?.DriverContractEsign?.[index]?.DriverContractEsignDetails?.[0]?.signer_signed_contract_s3_url :
                  driverLeaseDetails?.DriverContractEsign?.[index]?.pdf;
          return(
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-4">
            <div className="agreement-preview-section">
              <PDFViewer 
                pdfURL={contractPath}
                loading={loading} 
                emptyMsg="No agreement generated"
              />
            </div>
            <a 
              className={`agreement-download-btn ${isEmpty(contractPath) ? "disabled" : ""}`} 
              href={contractPath}
              target="_blank" 
              download 
            >
              Download Agreement
            </a>
          </div>
        )})}
      </div>
    </FlexViewRow>
  )
};

export default AgreementPreview;