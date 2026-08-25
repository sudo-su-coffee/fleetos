import React, { useEffect, useState } from 'react';
import { CircularProgress } from '@mui/material';
import { axiosService } from '../../../../../utils/api/axios';
import toast from 'react-hot-toast';
import './GuarantorDetails.scss';

const GuarantorDetails: React.FC<{ driver_id: number }> = ({ driver_id }) => {
  const [loading, setLoading] = useState(false);
  const [driver, setDriver] = useState<any>({});
  const [response, setResponse] = useState<any>({});

  const fetchData = async () => {
    try {
      setLoading(true);
      const params = { driver_id };
      const response = await axiosService.get('/driver-details/getDriverById', {
        params,
        withCredentials: true,
      });
      setResponse(response);
    } catch (error) {
      toast.error('Error: ' + error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [driver_id]);

  useEffect(() => {
    setDriver(response?.data?.Driver);
  }, [response]);

  const guarantor = driver?.DriverGuarantorDetails;
  const display = (v: string | undefined) => (v != null && v !== '' ? v : '--');

  if (loading) {
    return (
      <div className="guarantor-details-wrapper tab-loading">
        <CircularProgress size={32} />
      </div>
    );
  }

  return (
    <div className="tab-detail-minimal guarantor-details-wrapper">
      <div className="tab-section">
        <h3 className="tab-section-title">Guarantor information</h3>
        <div className="tab-rows">
          <div className="tab-row">
            <span className="tab-label">Guarantor name</span>
            <span className="tab-value">{display(guarantor?.name)}</span>
          </div>
          <div className="tab-row">
            <span className="tab-label">Guarantor email</span>
            <span className="tab-value">{display(guarantor?.email)}</span>
          </div>
          <div className="tab-row">
            <span className="tab-label">Phone number</span>
            <span className="tab-value">{display(guarantor?.phoneNo)}</span>
          </div>
          <div className="tab-row">
            <span className="tab-label">Occupation</span>
            <span className="tab-value">{display(guarantor?.occupation)}</span>
          </div>
        </div>
      </div>

      <div className="tab-section">
        <h3 className="tab-section-title">Document & address</h3>
        <div className="tab-rows">
          <div className="tab-row">
            <span className="tab-label">Aadhar No</span>
            <span className="tab-value">{display(guarantor?.aadharNumber)}</span>
          </div>
          <div className="tab-row">
            <span className="tab-label">PAN No</span>
            <span className="tab-value">{display(guarantor?.pan)}</span>
          </div>
          <div className="tab-row">
            <span className="tab-label">Relationship (Lessor/Guarantor)</span>
            <span className="tab-value">{display(guarantor?.relation)}</span>
          </div>
          <div className="tab-row tab-row-wrap">
            <span className="tab-label">Permanent address</span>
            <span className="tab-value">{display(guarantor?.permanentAddress)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuarantorDetails;
