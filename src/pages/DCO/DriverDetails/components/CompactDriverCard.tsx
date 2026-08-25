import React, { useState, useEffect } from 'react';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ShieldIcon from '@mui/icons-material/Shield';
import { Button, Tooltip, styled } from '@mui/material';
import moment from 'moment';
import WarningIcon from '@mui/icons-material/Warning';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import UndoIcon from '@mui/icons-material/Undo';
import ActionModal, { ActionType } from '../../AddDriver/components/actionModal/ActionModal';
import { useAuth } from '../../../../hooks/useAuth';
import { nestService } from '../../../../utils/api/axios';
import './CompactDriverCard.scss';

const StyledActionButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: '6px',
  padding: '6px 12px',
  fontSize: '12px',
  boxShadow: 'none',
  transition: 'all 0.2s ease-in-out',
  minWidth: 'unset',
  fontFamily: "'Inter', sans-serif",
  '&.defaulter': {
    backgroundColor: '#ef4123',
    color: theme.palette.common.white,
    '&:hover': {
      backgroundColor: '#d63a1f',
    },
  },
  '&.kyc': {
    backgroundColor: '#f58220',
    color: theme.palette.common.white,
    '&:hover': {
      backgroundColor: '#e0761c',
    },
  },
  '&.revert': {
    backgroundColor: '#0db14b',
    color: theme.palette.common.white,
    '&:hover': {
      backgroundColor: '#0a9a3d',
    },
    '&.Mui-disabled': {
      backgroundColor: '#0db14b',
      color: theme.palette.common.white,
      opacity: 0.5,
    },
  },
}));

interface CompactDriverCardProps {
  driver: any;
  driverLease: any;
  driver_id: number;
  refetchDriver: () => void;
  refetchLease: () => void;
}

const CompactDriverCard: React.FC<CompactDriverCardProps> = ({
  driver,
  driverLease,
  driver_id,
  refetchDriver,
  refetchLease,
}) => {
  const { user } = useAuth();
  const [canRevert, setCanRevert] = useState<boolean>(false);
  const [loadingRevertPreview, setLoadingRevertPreview] = useState(false);
  const [toggleActionModal, setToggleActionModal] = useState<{
    toggle: boolean;
    type: ActionType | null;
  }>({
    toggle: false,
    type: ActionType.DEFAULTER,
  });

  const handleDriverState = (type: ActionType) => {
    setToggleActionModal({
      toggle: true,
      type,
    });
  };

  const fetchRevertPreview = async () => {
    if (!driver_id) return;
    try {
      setLoadingRevertPreview(true);
      const response = await nestService.get('/repossession/revert-preview', {
        params: { driverId: driver_id },
        withCredentials: true,
      });

      if (response.data?.data?.canRevert !== undefined) {
        setCanRevert(response.data.data.canRevert);
      }
      setLoadingRevertPreview(false);
    } catch (error: any) {
      // If API fails, default to false (disable button)
      setCanRevert(false);
      // Only show error if it's not a 404 or expected error
      if (error?.response?.status !== 404) {
        console.error('Error fetching revert preview:', error);
      }
      setLoadingRevertPreview(false);
    }
  };

  const onSuccess = () => {
    setToggleActionModal({
      toggle: false,
      type: null,
    });
    refetchDriver();
    refetchLease();
    fetchRevertPreview();
  };

  useEffect(() => {
    fetchRevertPreview();
  }, [driver_id]);

  const isEnableForKYCSkip = (status: string | null, onboardingStatus?: string | null) => {
    if (
      onboardingStatus === 'DRIVER_ONBOARDED' ||
      onboardingStatus === 'KYC_SKIPPED' ||
      status?.toLowerCase().includes('approved')
    ) {
      return false;
    }
    return true;
  };

  const getStatusColor = (status?: string) => {
    if (!status) return '#6b7280';
    const statusLower = status.toLowerCase();
    if (statusLower.includes('track')) return '#0db14b';
    if (statusLower.includes('overdue') || statusLower.includes('defaulter')) return '#ef4123';
    if (statusLower.includes('pending')) return '#f58220';
    return '#6b7280';
  };

  return (
    <div className="compact-driver-card">
      <h3 className="compact-card-title">DRIVER DETAILS</h3>

      <div className="compact-driver-header">
        <div className="driver-avatar-compact">
          <PersonIcon sx={{ fontSize: 32 }} />
        </div>
        <div className="driver-info-compact">
          <div className="driver-name-compact">{driver?.name || 'N/A'}</div>
          <div className="driver-phone-compact">
            <PhoneIcon sx={{ fontSize: 12 }} />
            <span>{driver?.phoneNo || 'N/A'}</span>
          </div>
        </div>
      </div>

      <div className="compact-action-buttons">
        {driver && driver.LeeseTerms && driver?.LeeseTerms?.length > 0 && driver?.vehicle?.vehicle_id && (
          <Tooltip
            title="Click to mark this driver as a defaulter due to non-compliance or other reasons."
            placement="bottom"
            arrow
          >
            <span>
              <StyledActionButton
                variant="contained"
                className="defaulter"
                startIcon={<WarningIcon style={{ fontSize: 14 }} />}
                disabled={!(user.roles.includes('SuperAdmin') || user.roles.includes('DCO_MANAGER'))}
                onClick={() => handleDriverState(ActionType.DEFAULTER)}
              >
                Report as Defaulter
              </StyledActionButton>
            </span>
          </Tooltip>
        )}

        {driver && driver?.kycStatus && isEnableForKYCSkip(driver?.kycStatus, driver?.onboarding_status) && (
          <Tooltip
            title="Click to bypass the KYC verification process for this driver."
            placement="bottom"
            arrow
          >
            <span>
              <StyledActionButton
                variant="contained"
                className="kyc"
                startIcon={<VerifiedUserIcon style={{ fontSize: 14 }} />}
                disabled={!(user.roles.includes('SuperAdmin') || user.roles.includes('DCO_MANAGER'))}
                onClick={() => handleDriverState(ActionType.SKIP_KYC)}
              >
                Skip KYC Verification
              </StyledActionButton>
            </span>
          </Tooltip>
        )}

        {driver && canRevert && (
          <Tooltip
            title="Click to revert the defaulter status for this driver."
            placement="bottom"
            arrow
          >
            <span>
              <StyledActionButton
                variant="contained"
                className="revert"
                startIcon={<UndoIcon style={{ fontSize: 14 }} />}
                disabled={
                  !(user?.roles?.includes('SuperAdmin') || user?.roles?.includes('DCO_MANAGER')) ||
                  loadingRevertPreview
                }
                onClick={() => handleDriverState(ActionType.REVERT_DEFAULTER)}
              >
                Revert Defaulter
              </StyledActionButton>
            </span>
          </Tooltip>
        )}
      </div>

      {driverLease?.status && (
        <div
          className="driver-status-compact"
          style={{
            backgroundColor: `${getStatusColor(driverLease.status)}20`,
            borderColor: getStatusColor(driverLease.status),
            color: getStatusColor(driverLease.status),
          }}
        >
          <ShieldIcon sx={{ fontSize: 12 }} />
          <span>{driverLease.status}</span>
        </div>
      )}

      <div className="compact-driver-details">
        <div className="compact-detail-item">
          <EmailIcon sx={{ fontSize: 13 }} />
          <div className="detail-content">
            <div className="detail-label-compact">Email</div>
            <div className="detail-value-compact">{driver?.DriverAdditionalDetails?.email || 'N/A'}</div>
          </div>
        </div>

        <div className="compact-detail-item">
          <CalendarTodayIcon sx={{ fontSize: 13 }} />
          <div className="detail-content">
            <div className="detail-label-compact">DOB</div>
            <div className="detail-value-compact">
              {driver?.DriverAdditionalDetails?.dob
                ? moment(driver.DriverAdditionalDetails.dob).format('DD MMM YYYY')
                : 'N/A'}
            </div>
          </div>
        </div>

        <div className="compact-detail-item detail-item-address">
          <LocationOnIcon sx={{ fontSize: 13 }} />
          <div className="detail-content">
            <div className="detail-label-compact">Address</div>
            <div className="detail-value-compact">
              {driver?.DriverAdditionalDetails?.permanent_address || 'N/A'}
            </div>
          </div>
        </div>
      </div>

      {toggleActionModal.toggle && driver_id && (
        <ActionModal
          show={toggleActionModal.toggle}
          onHide={() =>
            setToggleActionModal({
              toggle: false,
              type: null,
            })
          }
          driverID={driver_id}
          onSuccess={onSuccess}
          type={{ type: toggleActionModal.type }}
        />
      )}
    </div>
  );
};

export default CompactDriverCard;
