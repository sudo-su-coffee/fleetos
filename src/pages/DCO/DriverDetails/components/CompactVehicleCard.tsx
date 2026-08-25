import React from 'react';
import TagIcon from '@mui/icons-material/Tag';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';
import VehicleImage from './VehicleImage';
import moment from 'moment';
import { getStatusBadgeStyle } from '../../../../utils/statusStyles';
import './CompactVehicleCard.scss';

interface CompactVehicleCardProps {
  driver: any;
  driverLease?: any;
}

const capitalizeCity = (city: string | undefined): string => {
  if (!city) return 'N/A';
  return city
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const capitalizeStatus = (status: string | undefined): string => {
  if (!status) return 'N/A';
  return status
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const CompactVehicleCard: React.FC<CompactVehicleCardProps> = ({ driver, driverLease }) => {
  // Check if driver is a defaulter
  const isDefaulter = driver?.isDriverDefulter === true;
  
  // Use pastVehicleDetails if defaulter, otherwise use vehicle
  const vehicleData = isDefaulter ? driver?.pastVehicleDetails : driver?.vehicle;
  const vehicleModel = vehicleData?.vehicleModelDetails;
  const vehicle = vehicleData;

  return (
    <div className={`compact-vehicle-card ${isDefaulter ? 'defaulter' : ''}`}>
      <h3 className="compact-card-title">{isDefaulter ? 'VEHICLE DEFAULT DETAILS' : 'VEHICLE DETAILS'}</h3>
      
      <div className="compact-vehicle-image">
        <VehicleImage vehicle_id={vehicle?.vehicle_id} driver={driver} isDefaulter={isDefaulter} />
      </div>

      <div className="compact-vehicle-info">
        <div className="vehicle-name-row">
          <div className="vehicle-name">
            {vehicleModel?.manufacturer_name || 'N/A'} {vehicleModel?.model_name || ''}
          </div>
          <div className="vehicle-category-tag">
            {vehicleModel?.vehicle_category || 'N/A'}
          </div>
        </div>

        {vehicle?.reg_no && (
          <div className="vehicle-reg-number">{vehicle.reg_no}</div>
        )}

        <div className="compact-vehicle-details">
          <div className="compact-detail-row">
            <TagIcon sx={{ fontSize: 12 }} />
            <span className="detail-label">{isDefaulter ? 'Past Vehicle ID:' : 'Chassis:'}</span>
            <span className="detail-value">{vehicle?.vehicle_id || 'N/A'}</span>
          </div>
          
          {/* City and Vehicle Status in one row */}
          <div className="compact-detail-row-dual">
            <div className="compact-detail-item-half">
              <LocationOnIcon sx={{ fontSize: 12 }} />
              <span className="detail-label">City:</span>
              <span className="detail-value">{capitalizeCity(vehicle?.city)}</span>
            </div>
            <div className="compact-detail-item-half">
              <CheckCircleIcon sx={{ fontSize: 12 }} />
              <span className="detail-label">Status:</span>
              <span className="detail-value status-badge-value" style={getStatusBadgeStyle(vehicle?.status)}>
                {capitalizeStatus(vehicle?.status)}
              </span>
            </div>
          </div>
          
          {/* Show registration details if defaulter */}
          {isDefaulter && vehicle?.registrationDetails && (
            <>
              {/* Defaulter Reason and Defaulter Date in one row */}
              <div className="compact-detail-row-dual">
                <div className="compact-detail-item-half">
                  <InfoIcon sx={{ fontSize: 12 }} />
                  <span className="detail-label">Reason:</span>
                  <span className="detail-value">{vehicle.registrationDetails.repossessionReason || 'N/A'}</span>
                </div>
                <div className="compact-detail-item-half">
                  <InfoIcon sx={{ fontSize: 12 }} />
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">
                    {vehicle.registrationDetails.repossessionDate
                      ? moment(vehicle.registrationDetails.repossessionDate).format('DD MMM YYYY')
                      : 'N/A'}
                  </span>
                </div>
              </div>
              <div className="compact-detail-row">
                <InfoIcon sx={{ fontSize: 12 }} />
                <span className="detail-label">Defaulted By:</span>
                <span className="detail-value">{vehicle.registrationDetails.repossesedBy || 'N/A'}</span>
              </div>
              <div className="compact-detail-row">
                <InfoIcon sx={{ fontSize: 12 }} />
                <span className="detail-label">Approved By:</span>
                <span className="detail-value">{vehicle.registrationDetails.repossessionApprovedBy || 'N/A'}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompactVehicleCard;
