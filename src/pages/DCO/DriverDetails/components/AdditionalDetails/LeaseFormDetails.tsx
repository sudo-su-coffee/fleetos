import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { CircularProgress } from '@mui/material';
import { axiosService } from '../../../../../utils/api/axios';
import toast from 'react-hot-toast';
import './LeaseFormDetails.scss';

const LeaseFormDetails: React.FC<{ driver_id: number }> = ({ driver_id }) => {
  const [loading, setLoading] = useState(false);
  const [driverLeaseForm, setDriverLeaseForm] = useState<any>({});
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
    setDriverLeaseForm(response?.data?.Driver?.LeeseTerms?.[0]);
  }, [response]);

  const encryptValue = (value: string) => {
    if (!value || value.length < 4) return value;
    const firstTwo = value.substring(0, 2);
    const lastTwo = value.substring(value.length - 2);
    return firstTwo + 'x'.repeat(value.length - 4) + lastTwo;
  };

  const formatCurrency = (val: number | undefined) =>
    val != null ? `₹${(val / 100).toFixed(2)}` : '--';

  const formatDate = (d: string | undefined) =>
    d ? moment(d).format('DD MMM YYYY') : '--';

  if (loading) {
    return (
      <div className="tab-loading lease-form-details-wrapper">
        <CircularProgress size={32} />
      </div>
    );
  }

  const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="tab-row">
      <span className="tab-label">{label}</span>
      <span className="tab-value">{value ?? '--'}</span>
    </div>
  );

  return (
    <div className="tab-detail-minimal lease-form-details-wrapper">
      <div className="tab-section">
        <h3 className="tab-section-title">Lease terms</h3>
        <div className="tab-rows">
          <Row label="Lease rental per day" value={formatCurrency(driverLeaseForm?.lease_rental)} />
          <Row
            label="Lease term"
            value={driverLeaseForm?.lease_term != null ? `${driverLeaseForm.lease_term} months` : '--'}
          />
          <Row label="Security" value={formatCurrency(driverLeaseForm?.security_deposit)} />
          <Row label="Processing fee" value={formatCurrency(driverLeaseForm?.processing_fee)} />
          <Row label="Additional charges" value={formatCurrency(driverLeaseForm?.additional_charges)} />
          <Row label="Payment method" value={driverLeaseForm?.payment_method || '--'} />
          <Row label="Due date" value={formatDate(driverLeaseForm?.due_date)} />
          <Row
            label="Permitted kilometers"
            value={driverLeaseForm?.permitted_km != null ? `${driverLeaseForm.permitted_km} kms` : '--'}
          />
          <Row label="Place of signing agreement" value={driverLeaseForm?.place_of_signing_agreement ?? '--'} />
        </div>
      </div>

      <div className="tab-section">
        <h3 className="tab-section-title">Bank account details</h3>
        <div className="tab-rows">
          <Row label="Service provider name" value={driverLeaseForm?.service_provider_name ?? '--'} />
          <Row label="SP bank name" value={driverLeaseForm?.service_provider_bank_name ?? '--'} />
          <Row
            label="SP IFSC"
            value={
              driverLeaseForm?.service_provider_ifsc
                ? encryptValue(driverLeaseForm.service_provider_ifsc.toString())
                : '--'
            }
          />
          <Row
            label="SP account no"
            value={
              driverLeaseForm?.service_provider_account_no
                ? encryptValue(driverLeaseForm.service_provider_account_no.toString())
                : '--'
            }
          />
          <Row label="SP account holder name" value={driverLeaseForm?.service_provider_account_holder_name ?? '--'} />
          <Row label="SP branch" value={driverLeaseForm?.service_provider_bank_name ?? '--'} />
          <div className="tab-divider" />
          <Row label="Lessor name" value={driverLeaseForm?.lessor_name ?? '--'} />
          <Row label="Lessor branch" value={driverLeaseForm?.lessor_branch ?? '--'} />
          <Row label="Lessor account holder name" value={driverLeaseForm?.lessor_account_holder_name ?? '--'} />
          <Row
            label="Lessor account no"
            value={
              driverLeaseForm?.lessor_account_no
                ? encryptValue(driverLeaseForm.lessor_account_no.toString())
                : '--'
            }
          />
          <Row label="Lessor bank name" value={driverLeaseForm?.lessor_bank_name ?? '--'} />
          <Row label="Relationship of lessor and guarantor" value={driverLeaseForm?.relationship ?? '--'} />
        </div>
      </div>

      <div className="tab-section">
        <h3 className="tab-section-title">Net worth and cheque details</h3>
        <div className="tab-rows">
          <Row label="Drawn on" value={formatDate(driverLeaseForm?.drawn_on)} />
          <Row label="Cheque number" value={driverLeaseForm?.cheque_no ?? '--'} />
          <Row label="Phone number" value={driverLeaseForm?.poc_phoneNo ?? '--'} />
          <Row label="Cheque amount" value={formatCurrency(driverLeaseForm?.cheque_amount)} />
          <Row label="In favour of" value={driverLeaseForm?.in_favour_of ?? '--'} />
        </div>
      </div>
    </div>
  );
};

export default LeaseFormDetails;
