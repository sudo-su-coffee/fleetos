// libraries
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CircularProgress } from '@mui/material';
// components
import CompactVehicleCard from './components/CompactVehicleCard';
import CompactDriverCard from './components/CompactDriverCard';
import CompactLeaseCard from './components/CompactLeaseCard';
import TabGroup, { Item } from '../../../components/TabGroup/TabGroup';
import GuarantorDetails from './components/AdditionalDetails/GuarantorDetails';
import LeaseFormDetails from './components/AdditionalDetails/LeaseFormDetails';
import AgreementPreview from './components/AdditionalDetails/AgreementPreview';
import NoResult from '../../NotFound/NoResult';
// utils and constants
import { axiosService } from '../../../utils/api/axios';
// styles
import './DriverDetails.scss';

const DriverDetails = () => {
  const { id: driver_id } = useParams();

  const [loading, setLoading] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [driver, setDriver] = useState<Record<string, any>>({});
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [response, setResponse] = useState<Record<string, any>>({});
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [driverLease, setDriverLease] = useState<Record<string, any>>({});

  const fetchData = async () => {
    try {
      setLoading(true);

      const params = {
        driver_id: driver_id,
      };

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

  const fetchDriverLeaseData = async () => {
    try {
      const params = { id: driver_id };

      const response = await axiosService.get('/driver-details/driverOwnPlan', {
        params,
        withCredentials: true,
      });

      setDriverLease(response.data.data);
    } catch (error) {
      toast.error('Error:' + error);
    }
  };

  useEffect(() => {
    fetchData();
    fetchDriverLeaseData();
  }, [driver_id]);

  useEffect(() => {
    setDriver(response?.data?.Driver);
  }, [response]);

  const tabs = React.useMemo<Item[]>(() => [
    {
      tabTitle: 'Guarantor Details',
      component: () => <GuarantorDetails driver_id={Number(driver_id)} />,
    },
    {
      tabTitle: 'Lease Form',
      component: () => <LeaseFormDetails driver_id={Number(driver_id)} />,
    },
    // {
    //   tabTitle: 'Transaction Details',
    //   component: () => <TransactionDetails driver_id={Number(driver_id)} />,
    // },
    // {
    //   tabTitle: 'Driver Documents',
    //   component: () => <DriverDocuments driver_id={Number(driver_id)} />,
    // },
    {
      tabTitle: 'Agreement',
      component: () => <AgreementPreview driver_id={Number(driver_id)} />,
    },
  ], [driver_id]);

  return (
    <div className="driver-details-wrapper">
      <div className="driver-details-content">
        {loading ? (
          <div className="driver-details-loading">
            <CircularProgress />
          </div>
        ) : (
          <>
            {driver !== null ? (
              <>
                <div className="driver-details-cards-row">
                  <CompactVehicleCard driver={driver} driverLease={driverLease} />
                  <CompactDriverCard
                    driver={driver}
                    driverLease={driverLease}
                    driver_id={Number(driver_id)}
                    refetchDriver={fetchData}
                    refetchLease={fetchDriverLeaseData}
                  />
                  <CompactLeaseCard driverLease={driverLease} />
                </div>

                <div className="driver-details-tabs">
                  <TabGroup tabGroupClassName="fullwidthtab justify-start" items={tabs} />
                </div>
              </>
            ) : (
              <NoResult />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DriverDetails;
