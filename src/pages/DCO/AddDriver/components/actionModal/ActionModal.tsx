import { Button, Modal } from '@themesberg/react-bootstrap';
import { RiCloseLine } from 'react-icons/ri';
import { useEffect, useState, useCallback } from 'react';
import CustomDropDown from '../../../../../components/CustomDropDown/CustomDropDown';
import { TextField } from '@mui/material';
import toast from 'react-hot-toast';
import { nestService } from '../../../../../utils/api/axios';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../../../utils/redux/store';
import { fetchApprovers } from '../../../../../utils/redux/common/common';

// Constants
const OTP_LENGTH = 6;
const ENDPOINTS = {
  DEALLOCATION_VERIFY_OTP: 'vehicle/repossession/verify-otp',
  DEALLOCATION_SEND_OTP: 'vehicle/repossession/send-otp',
  DEALLOCATION_APPROVERS: 'repossession/approvers',

  KYC_VERIFY_OTP: 'vehicle/kyc-bypass/verify',
  KYC_SEND_OTP: 'vehicle/kyc-bypass/send-otp',

  REVERT_DEFAULTER_VERIFY_OTP: 'repossession/revert-defaulter',
  REVERT_DEFAULTER_SEND_OTP: 'vehicle/repossession/send-otp',
} as const;

// Enums and Types
export enum ActionType {
  DEFAULTER = 'DEFAULTER',
  SKIP_KYC = 'SKIP_KYC',
  REVERT_DEFAULTER = 'REVERT_DEFAULTER',
}

interface OptionType {
  label: string | null;
  value: string | number | null;
}

interface ITypeOfAction {
  type: ActionType | null;
}

interface Props {
  show: boolean;
  onHide: () => void;
  driverID: string | number;
  onSuccess: () => void;
  type?: ITypeOfAction;
}

interface User {
  id: number | string;
  name: string;
}

interface DriverState {
  desc: string;
  otp: string;
  reason: OptionType;
  user: User;
}

const REASON_LIST: OptionType[] = [
  { label: 'Late Payment', value: 'Late Payment' },
  { label: 'Damage', value: 'Damage' },
  { label: 'Unauthorized use', value: 'Unauthorized use' },
  { label: 'Other', value: 'Other' },
];

const REVERT_DEFAULTER_REASON_LIST: OptionType[] = [
  { label: 'Other', value: 'Other' },
];

const INITIAL_STATE: DriverState = {
  desc: '',
  otp: '',
  user: { id: '', name: '' },
  reason: { label: '', value: '' },
};

const ActionModal = ({ show, onHide, driverID, onSuccess, type }: Props) => {
  const [loading, setLoading] = useState(false);
  const [otpGenerated, setOtpGenerated] = useState(false);
  const [token, setToken] = useState('');
  const [defaulter, setDefaulter] = useState<DriverState>(INITIAL_STATE);

  const dispatch = useDispatch<AppDispatch>();
  const { data: approvers, loadingApproval } = useSelector((state: RootState) => state.common.approvers);

  const validateForm = useCallback((): boolean => {
    if (otpGenerated) {
      const { otp } = defaulter;
      if (!otp || isNaN(Number(otp)) || otp.length !== OTP_LENGTH) {
        toast.error(`Please enter a valid ${OTP_LENGTH}-digit OTP`);
        return false;
      }
    } else {
      const { user, reason, desc } = defaulter;
      if (!user?.id) {
        toast.error('Please select the Person');
        return false;
      }
      // Only proceed with reason validation if not SKIP_KYC
      if (type?.type !== ActionType.SKIP_KYC) {
        if (!reason?.value) {
          toast.error('Please select the Reason');
          return false;
        }
        // For REVERT_DEFAULTER, description is always required
        if (type?.type === ActionType.REVERT_DEFAULTER) {
          if (!desc.trim()) {
            toast.error('Description is required');
            return false;
          }
        } else if (reason.value === 'Other' && !desc.trim()) {
          toast.error('Description is required');
          return false;
        }
      }
    }
    return true;
  }, [defaulter, otpGenerated, type]);

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      let endpoint;
      if (type?.type == ActionType.SKIP_KYC) {
        endpoint = otpGenerated ? ENDPOINTS.KYC_VERIFY_OTP : ENDPOINTS.KYC_SEND_OTP;
      } else if (type?.type === ActionType.REVERT_DEFAULTER) {
        endpoint = otpGenerated ? ENDPOINTS.REVERT_DEFAULTER_VERIFY_OTP : ENDPOINTS.REVERT_DEFAULTER_SEND_OTP;
      } else {
        endpoint = otpGenerated ? ENDPOINTS.DEALLOCATION_VERIFY_OTP : ENDPOINTS.DEALLOCATION_SEND_OTP;
      }

      const payload = otpGenerated
        ? { otp: defaulter.otp, driverId: driverID, token }
        : type?.type === ActionType.SKIP_KYC
          ? {
              approverId: defaulter.user.id,
              driverId: driverID,
            }
          : {
              description: defaulter.desc,
              approverId: defaulter.user.id,
              reason: defaulter.reason.value,
              driverId: driverID,
            };
      const { data } = await nestService.post(endpoint, payload);

      const successMessage =
        type?.type === ActionType.SKIP_KYC
          ? otpGenerated
            ? 'KYC bypass successful'
            : 'OTP sent successfully'
          : type?.type === ActionType.REVERT_DEFAULTER
            ? otpGenerated
              ? 'Defaulter status reverted successfully'
              : 'OTP sent successfully'
            : otpGenerated
              ? 'Driver marked as defaulter successfully'
              : 'OTP sent successfully';

      toast.success(successMessage);

      if (otpGenerated) {
        onSuccess();
      } else {
        setOtpGenerated(true);
        setToken(data?.data?.token);
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Operation failed. Please try again');
    } finally {
      setLoading(false);
    }
  };

  const handleUserChange = (option: any) => {
    setDefaulter((prev) => ({
      ...prev,
      user: {
        id: option.id,
        name: option.name,
      },
    }));
  };

  const handleReasonChange = (option: any) => {
    setDefaulter((prev) => ({
      ...prev,
      reason: {
        label: option?.label,
        value: option?.value,
      },
    }));
  };

  useEffect(() => {
    if (approvers.length === 0) {
      dispatch(fetchApprovers(ENDPOINTS.DEALLOCATION_APPROVERS));
    }
  }, [dispatch, approvers.length]);

  // Auto-select "Other" reason when modal opens for REVERT_DEFAULTER
  useEffect(() => {
    if (show && type?.type === ActionType.REVERT_DEFAULTER && !otpGenerated) {
      setDefaulter((prev) => ({
        ...prev,
        reason: { label: 'Other', value: 'Other' },
      }));
    }
    // Reset form when modal closes
    if (!show) {
      setDefaulter(INITIAL_STATE);
      setOtpGenerated(false);
      setToken('');
    }
  }, [show, type?.type, otpGenerated]);

  const renderForm = () => {
    if (otpGenerated) {
      return (
        <div className="d-flex gap-5 w-100">
          <div className="form-field d-flex flex-column w-100">
            <label className="form-label" htmlFor="otp" style={styles.label}>
              Verify OTP <span className="text-danger">*</span>
            </label>
            <TextField
              id="otp"
              type="number"
              className="form-input"
              size="small"
              variant="outlined"
              required
              placeholder="OTP"
              inputProps={{
                maxLength: OTP_LENGTH,
                pattern: '[0-9]*',
              }}
              value={defaulter.otp}
              onWheel={(event) => (event.target as HTMLInputElement).blur()}
              onChange={(e) => {
                const value = e.target.value;
                if (value.length <= OTP_LENGTH) {
                  setDefaulter((prev) => ({ ...prev, otp: value }));
                }
              }}
            />
            <span style={styles.otpMessage}>
              OTP has been sent to <b>{defaulter.user.name}'s</b> registered mobile number.
            </span>
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="full-width">
          <CustomDropDown
            className="full-width"
            title="Approval"
            required
            titleClass="font-bold-600-14-17 color-555459"
            containerStyle={{ zIndex: 1 }}
            isFetching={loadingApproval}
            options={approvers}
            value={defaulter.user}
            placeholder="Select Person"
            onChange={handleUserChange}
            getOptionLabel={(option) => option?.name.toString()}
            getOptionValue={(option) => option?.id?.toString()}
          />
        </div>
        {type?.type !== ActionType.SKIP_KYC && (
          <div className="full-width mt-3">
            <CustomDropDown
              className="full-width"
              title="Reason"
              titleClass="font-bold-600-14-17 color-555459"
              containerStyle={{ zIndex: 1 }}
              required
              options={type?.type === ActionType.REVERT_DEFAULTER ? REVERT_DEFAULTER_REASON_LIST : REASON_LIST}
              value={defaulter.reason}
              placeholder="Select Reason"
              onChange={handleReasonChange}
              getOptionLabel={(option) => option?.label?.toString() ?? ''}
              getOptionValue={(option) => option?.value?.toString() ?? ''}
            />
          </div>
        )}

        {(defaulter.reason.value === 'Other' || type?.type === ActionType.REVERT_DEFAULTER) && (
          <div className="full-width mt-3">
            <div className="mb-3">
              <label htmlFor="defaulterReason" className="form-label" style={styles.label}>
                Description <span className="text-danger">*</span>
              </label>
              <textarea
                className="form-control border rounded-2"
                id="defaulterReason"
                value={defaulter.desc}
                onChange={(event) => setDefaulter((prev) => ({ ...prev, desc: event.target.value }))}
                style={styles.textarea}
              />
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <Modal centered show={show} onHide={onHide}>
      <Modal.Header className="px-4 pt-4 d-flex justify-content-between align-items-center">
        <Modal.Title className="h6 font-med-500-20-24 font-accent">
          {type?.type === ActionType.SKIP_KYC
            ? 'Skip KYC Verification'
            : type?.type === ActionType.REVERT_DEFAULTER
              ? 'Revert Defaulter'
              : 'Mark as Defaulter'}
        </Modal.Title>
        <RiCloseLine style={styles.closeIcon} onClick={onHide} />
      </Modal.Header>
      <Modal.Body className="px-4">
        {renderForm()}
        <div className="d-grid gap-2 mt-4">
          <Button
            className="w-full p-2 border border-0 fw-medium rounded-2"
            onClick={handleSubmit}
            disabled={loading}
            style={styles.button}
          >
            <span className="d-flex justify-content-center align-items-center gap-2">
              {loading
                ? otpGenerated
                  ? 'Verifying...'
                  : 'Generating OTP...'
                : otpGenerated
                  ? 'Verify OTP'
                  : 'Generate OTP'}
            </span>
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

const styles = {
  label: {
    color: '#555459',
    fontWeight: '600',
    fontSize: '12px',
    fontFamily: 'Inter, DM sans',
  },
  textarea: {
    boxShadow: 'none',
    color: '#333',
    fontWeight: '500',
    fontSize: '14px',
  },
  closeIcon: {
    width: 24,
    height: 24,
    cursor: 'pointer',
  },
  button: {
    backgroundColor: '#125eaf',
  },
  otpMessage: {
    fontSize: '10px',
    // color: 'red',
    color: '#666',
    marginTop: '5px',
  },
} as const;

export default ActionModal;
