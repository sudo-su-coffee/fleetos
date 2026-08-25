import React from 'react';
import moment from 'moment-timezone';
import { TableColumn } from 'react-data-table-component';
import { CiCalendar } from 'react-icons/ci';
import { FaCopy } from 'react-icons/fa';
import { HiOutlineDeviceMobile } from 'react-icons/hi';
import { MdMobileOff } from 'react-icons/md';
import { RiDownloadLine, RiEBike2Line, RiCheckLine, RiTimeLine, RiErrorWarningLine, RiWifiOffLine, RiForbidLine } from 'react-icons/ri';
import styled from 'styled-components';
import ThreeWheeler from '../assets/img/3Wheeler.svg';
import DeepDischarge from '../assets/img/DeepDischarge.svg';
import HighTemperature from '../assets/img/HighTemperature.svg';
import InsuranceClaim from '../assets/img/InsuranceClaim.svg';
import LowBattery from '../assets/img/LowBattery.svg';
import RoadAssistance from '../assets/img/RoadAssistance.svg';
import ServiceDue from '../assets/img/ServiceDue.svg';
import TumbDown from '../assets/img/TumbDown.svg';
import serviceRequestRaised from '../assets/img/serviceRequestRaised.svg';
import vehicleAssigned from '../assets/img/vehicleAssigned.svg';
import vehicleAudit from '../assets/img/vehicleAudit.svg';
import vehicleTest from '../assets/img/vehicleTest.svg';
import StyledButton from '../components/StyledButton/StyledButton';
import MemberRowDropDown from '../pages/AdminPanel/ManageMembers/MemberRow/MemberRowDropDown';
import CalenderSRAdmin from '../pages/EcoSystems/ServiceSummary/ServiceRequest/CalenderSRAdmin/CalenderSRAdmin';
import RowDropDown from '../pages/EcoSystems/ServiceSummary/ServiceRequest/RowDropDown/RowDropDown';
import { PROTECTED_ROUTES } from '../AppRoutes';
import { post } from '../utils/api/axios';
import {
  handleCopy,
  resolveDateTime,
  resolveRequestType,
  resolveServiceVendor,
  resolvevehicleStatus,
} from '../utils/common.functions';
import { RouterOutput } from '../utils/trpc';
import { CustomerDetails, LeasePlanType } from '../utils/types/api.types';
import { TRANSLATE } from './constants';
import './style.scss';

const PStyled = styled.p`
  margin: 0;
  padding: 0;
  align-items: center;
  justify-content: center;
  display: flex;
  font-family: Inter;
  font-size: 0.75rem;
  line-height: 0.9375rem;
  color: $secondary-color-4;
`;

// const role_id = JSON.parse(localStorage.getItem("user") || "{}")
//   ?.adminRoleMaps[0].role_id;

// console.log('role_id', role_id);
const handleCellClick = (row: any) => {
  // Check if the asset_type is battery
  if (row.asset_type === 'battery') {
    const batteryDetailsUrl = PROTECTED_ROUTES.BatteryDetails.path.replaceAll(':vehicleId', row.vehicle_id);
    window.open(batteryDetailsUrl, '_blank');
  } else {
    const vehicleDetailsUrl = PROTECTED_ROUTES.VehicleDetails.path.replaceAll(':vehicleId', row.vehicle_id);
    window.open(vehicleDetailsUrl, '_blank');
  }
};

const currentMonth = moment().format('MMMM');

export type FleetRequestOutput = RouterOutput['fleet']['fleetRequestListing']['data'][0];
export const columns: TableColumn<FleetRequestOutput>[] = [
  {
    name: 'Request ID',
    selector: (row) => row.fleet_req_Id,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'fleet_req_Id',
  },
  {
    name: 'Customer Name',
    selector: (row) => row?.customer_mst?.org_name ?? row?.customer_mst?.contact_person ?? '-',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'customer_mst.org_name',
  },
  {
    name: 'Request Date',
    selector: (row) => row.created_date,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'created_date',
    format: (row) => moment(row.created_date).format('DD/MM/YY'),
    // cell: (row) => <PStyled>{row.created_date}</PStyled>,
    // headerStyle: (selector, id) => {
    //   return { textAlign: "center" }; // removed partial line here
    // },
  },
  {
    name: 'City',
    selector: (row) => row.city,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'city',
  },
  {
    name: 'Vehicle Category',
    selector: (row) => row?.vehicleModelMst?.vehicle_category ?? '',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicleModelMst.vehicle_category',
  },
  {
    name: 'Vehicle Make & Model',
    selector: (row) => row?.vehicleModelMst?.model_name ?? '',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'model_name',
  },
  {
    name: 'Vehicle Requirement',
    selector: (row) => row.city,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'fleet_req_Id',
  },
  {
    name: 'Requirement Date',
    selector: (row) => (row.est_delivery_date ? moment(row.est_delivery_date).format('DD/MM/YY') : '-'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'est_delivery_date',
  },
  {
    name: 'Status',
    selector: (row) => TRANSLATE[row.status],
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'status',
  },
  {
    name: 'Est Delivery Date',
    selector: (row) => (row.est_delivery_date ? moment(row.est_delivery_date).format('DD/MM/YY') : '-'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'est_delivery_date',
  },
  {
    name: 'Quantity',
    selector: (row) => row.qty,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'est_delivery_date',
  },
  {
    name: 'Assigned',
    selector: (row) => row._count.VehicleStockMst,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'est_delivery_date',
  },
];

export type ServiceRequestOutput = RouterOutput['ecosystem']['serviceRequestListing']['data'][0];
export type ServiceRaisedOutput = RouterOutput['ecosystem']['serviceRequestListing']['data'][0];
export type DueForServiceOutput = RouterOutput['ecosystem']['dueForServiceListing']['data'][0];
export type ServiceLogOutput = RouterOutput['ecosystem']['serviceLogListing']['data'][0];

export const customerFleetColumns: TableColumn<FleetRequestOutput>[] = [
  {
    name: 'Request ID',
    selector: (row) => row.fleet_req_Id,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'fleet_req_Id',
  },
  {
    name: 'Request Date',
    selector: (row) => row.created_date,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'created_date',
    format: (row) => moment(row.created_date).format('DD/MM/YY'),
    // cell: (row) => <PStyled>{row.created_date}</PStyled>,
    // headerStyle: (selector, id) => {
    //   return { textAlign: "center" }; // removed partial line here
    // },
  },
  {
    name: 'City',
    selector: (row) => row.city,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'city',
  },
  {
    name: 'Vehicle Category',
    selector: (row) => row?.vehicleModelMst?.vehicle_category ?? '',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicleModelMst.vehicle_category',
  },
  {
    name: 'Vehicle Make & Model',
    selector: (row) => row?.vehicleModelMst?.model_name ?? '',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'model_name',
  },
  {
    name: 'Vehicle Requirement',
    selector: (row) => row.city,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'fleet_req_Id',
  },
  {
    name: 'Requirement Date',
    selector: (row) => (row.est_delivery_date ? moment(row.est_delivery_date).format('DD/MM/YY') : '-'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'est_delivery_date',
  },
  {
    name: 'Status',
    selector: (row) => TRANSLATE[row.status],
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'status',
  },
  {
    name: 'Est Delivery Date',
    selector: (row) => (row.est_delivery_date ? moment(row.est_delivery_date).format('DD/MM/YY') : '-'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'est_delivery_date',
  },
  {
    name: 'Quantity',
    selector: (row) => row.qty,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'est_delivery_date',
  },
  {
    name: 'Assigned',
    selector: (row) => row._count.VehicleStockMst,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'est_delivery_date',
  },
];

// #555459()

const formatTimestampAgo = (timestamp: any) => {
  const now = moment(new Date()); // current time
  let newtimestamp = moment.utc(timestamp).tz('Asia/Kolkata').format('YYYY-MM-DDTHH:mm:ss');
  const inputTime = moment(new Date(newtimestamp));
  const duration = moment.duration(now.diff(inputTime));
  if (duration.asYears() >= 1) {
    return `${Math.floor(duration.asYears())} year(s) ago`;
  } else if (duration.asMonths() >= 1) {
    return `${Math.floor(duration.asMonths())} month(s) ago`;
  } else if (duration.asWeeks() >= 1) {
    return `${Math.floor(duration.asWeeks())} week(s) ago`;
  } else if (duration.asDays() >= 1) {
    return `${Math.floor(duration.asDays())} day(s) ago`;
  } else if (duration.asHours() >= 1) {
    return `${Math.floor(duration.asHours())} hour(s) ago`;
  } else if (duration.asMinutes() >= 1) {
    return `${Math.floor(duration.asMinutes())} minute(s) ago`;
  } else {
    return `a few seconds ago`;
  }
};
export type VehicleInventoryOutput = RouterOutput['vehicle']['vehicleInventoryListing']['data'][0];

// Sub Status utility functions
export type SubStatusType = 
  | 'operational' 
  | 'last-seen-48-hours-ago' 
  | 'last-seen-7-days-ago' 
  | 'never-connected' 
  | 'vehicle-without-iot';

export interface SubStatusConfig {
  label: string;
  iconComponent: React.ComponentType<{ size?: number }>;
  backgroundColor: string;
  textColor: string;
}

// Sub Status enum values (used in filters/API)
export type SubStatusEnum = 
  | 'OPERATIONAL'
  | 'LAST_SEEN_48_HOURS_PLUS'
  | 'LAST_SEEN_7_DAYS_PLUS'
  | 'VEHICLE_WITHOUT_IOT';

// Shared mapping: Sub Status enum to display label (for filter bar and UI)
export const SUB_STATUS_DISPLAY_LABELS: Record<SubStatusEnum, string> = {
  'OPERATIONAL': 'Operational',
  'LAST_SEEN_48_HOURS_PLUS': 'Last seen 48+ hours ago',
  'LAST_SEEN_7_DAYS_PLUS': 'Last seen 7+ days ago',
  'VEHICLE_WITHOUT_IOT': 'Vehicle Without IoT',
};

// Shared mapping: Sub Status enum to API label format (for API calls)
export const SUB_STATUS_API_LABELS: Record<SubStatusEnum, string> = {
  'OPERATIONAL': 'Operational',
  'LAST_SEEN_48_HOURS_PLUS': 'Last seen 48 hours+ ago',
  'LAST_SEEN_7_DAYS_PLUS': 'Last seen 7 days+ ago',
  'VEHICLE_WITHOUT_IOT': 'Vehicle Without IoT',
};

// Mapping configuration for last_seen_at API label strings to SubStatusType
const LAST_SEEN_AT_STATUS_MAPPINGS: Array<{
  patterns: string[];
  status: SubStatusType;
}> = [
  {
    patterns: ['operational'],
    status: 'operational',
  },
  {
    patterns: ['last seen 48 hours+ ago'],
    status: 'last-seen-48-hours-ago',
  },
  {
    patterns: ['last seen 7 days+ ago'],
    status: 'last-seen-7-days-ago',
  },
  {
    patterns: ['vehicle without iot'],
    status: 'vehicle-without-iot',
  },
  {
    patterns: ['never connected'],
    status: 'never-connected',
  },
];

// Helper function to map last_seen_at API label string to SubStatusType
const mapLastSeenAtToSubStatus = (lastSeenAt: string): SubStatusType | null => {
  if (!lastSeenAt) return null;
  
  const lastSeenAtLower = lastSeenAt.toLowerCase().trim();
  
  // Find the first matching pattern and return its corresponding status
  for (const mapping of LAST_SEEN_AT_STATUS_MAPPINGS) {
    if (mapping.patterns.some((pattern) => lastSeenAtLower.includes(pattern))) {
      return mapping.status;
    }
  }
  
  return null;
};

export const getSubStatus = (row: VehicleInventoryOutput): SubStatusType => {
  const connectivityStatus = row?.connectivityStatus;
  const lastSeenAt = row?.last_seen_at;
  
  // When connectivityStatus is CONNECTED_ON_DELIVERY, use last_seen_at field from backend
  // This ensures the frontend displays the same status as returned by the backend
  if (connectivityStatus === 'CONNECTED_ON_DELIVERY' && lastSeenAt) {
    const mappedStatus = mapLastSeenAtToSubStatus(lastSeenAt);
    if (mappedStatus) {
      return mappedStatus;
    }
  }
  
  // When connectivityStatus is PENDING_CONNECTIVITY, use last_seen_at field from backend
  if (connectivityStatus === 'PENDING_CONNECTIVITY' && lastSeenAt) {
    const mappedStatus = mapLastSeenAtToSubStatus(lastSeenAt);
    if (mappedStatus) {
      return mappedStatus;
    }
  }
  
  // When connectivityStatus is EXEMPT, use last_seen_at field to determine sub-status
  if (connectivityStatus === 'EXEMPT' && lastSeenAt) {
    const mappedStatus = mapLastSeenAtToSubStatus(lastSeenAt);
    if (mappedStatus) {
      return mappedStatus;
    }
    // Default to vehicle-without-iot for EXEMPT status if no mapping found
    return 'vehicle-without-iot';
  }
  
  const iotConnected = row?.calculatedDashboard?.iotConnected;
  const lastDataReceivedAt = row?.calculatedDashboard?.lastDataReceivedAt;
  const hasDevice = row?.imeiDeviceMapping?.deviceType;
  
  // Vehicle Without IoT - no device mapping and iotConnected is false/undefined
  if (!hasDevice && (iotConnected === false || iotConnected === undefined)) {
    return 'vehicle-without-iot';
  }
  
  // If vehicle has IoT device or is connected, check data transmission
  if (hasDevice || iotConnected === true) {
    // Never Connected - has IoT device but never transmitted data
    if (!lastDataReceivedAt) {
      return 'never-connected';
    }
    
    // Calculate time difference
    const lastSeen = moment(lastDataReceivedAt);
    const now = moment();
    const hoursDiff = now.diff(lastSeen, 'hours');
    const daysDiff = now.diff(lastSeen, 'days');
    
    // Operational - data within last 48 hours
    if (hoursDiff <= 48) {
      return 'operational';
    }
    
    // Last seen 7+ days ago
    if (daysDiff >= 7) {
      return 'last-seen-7-days-ago';
    }
    
    // Last seen 48+ hours ago (but less than 7 days)
    // This condition is always true if we reach here (hoursDiff > 48 && daysDiff < 7)
    return 'last-seen-48-hours-ago';
  }
  
  // Edge case: hasDevice is falsy and iotConnected is neither true, false, nor undefined (e.g., null)
  // This should be rare, but handle it gracefully
  return 'never-connected';
};

export const getSubStatusConfig = (status: SubStatusType): SubStatusConfig => {
  const configs: Record<SubStatusType, SubStatusConfig> = {
    'operational': {
      label: 'Operational',
      iconComponent: RiCheckLine,
      backgroundColor: '#E8F5E9',
      textColor: '#2E7D32',
    },
    'last-seen-48-hours-ago': {
      label: 'Last seen 48+ hours ago',
      iconComponent: RiTimeLine,
      backgroundColor: '#FFF9C4',
      textColor: '#F57F17',
    },
    'last-seen-7-days-ago': {
      label: 'Last seen 7+ days ago',
      iconComponent: RiErrorWarningLine,
      backgroundColor: '#FFF3E0',
      textColor: '#F57C00',
    },
    'never-connected': {
      label: 'Never connected',
      iconComponent: RiWifiOffLine,
      backgroundColor: '#E3F2FD',
      textColor: '#1565C0',
    },
    'vehicle-without-iot': {
      label: 'Vehicle Without IoT',
      iconComponent: RiForbidLine,
      backgroundColor: '#F5F5F5',
      textColor: '#757575',
    },
  };
  
  return configs[status];
};

// Styled components for Sub Status Badge
const BadgeContainer = styled.div<{ backgroundColor: string; textColor: string }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 16px;
  background-color: ${(props) => props.backgroundColor};
  color: ${(props) => props.textColor};
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  line-height: 1.2;
  min-height: 24px;
`;

const IconWrapper = styled.span`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LabelText = styled.span`
  display: inline-block;
  line-height: 1.2;
`;

// Sub Status component
const SubStatusBadge = ({ row }: { row: VehicleInventoryOutput }) => {
  const subStatus = getSubStatus(row);
  const config = getSubStatusConfig(subStatus);
  const IconComponent = config.iconComponent;
  
  return (
    <BadgeContainer backgroundColor={config.backgroundColor} textColor={config.textColor}>
      <IconWrapper>
        <IconComponent size={16} />
      </IconWrapper>
      <LabelText>
        {config.label}
      </LabelText>
    </BadgeContainer>
  );
};

export const VehicleInventoryListingColumns: TableColumn<VehicleInventoryOutput>[] = [
  {
    name: 'Number',
    // selector: (row) => row?.reg_no ?? "",
    selector: (row) => {
      const regNo = row?.reg_no ?? '';
      const someOtherValue = row?.calculatedDashboard?.iotConnected ? 'Connected' : 'Disconnected';
      return `${regNo} - ${someOtherValue}`;
    },
    sortable: true,
    width: '200px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicle_id',
    cell: (row: any) => (
      <PStyled>
        {row?.calculatedDashboard?.iotConnected ? (
          <HiOutlineDeviceMobile size={14} style={{ marginRight: 4 }} />
        ) : (
          <MdMobileOff style={{ marginRight: 4 }} />
        )}
        <p
          onClick={() => handleCellClick(row)}
          style={{
            color: '#555459',
            fontSize: '0.75rem',
            marginRight: '5px',
            maxWidth: '100px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            flex: 1,
          }}
        >
          {row.asset_type === 'battery' ? row?.vehicle_id : (row?.reg_no ?? '')}
        </p>
        <span
          onClick={() => handleCopy(row?.reg_no ?? '')}
          style={{
            display: 'flex',
            alignItems: 'center',
            height: '30px',
            width: '30px',
            cursor: 'pointer',
            marginLeft: '5px',
          }}
        >
          <FaCopy color="#125EAF" />
        </span>
        {/* {row?.calculatedDashboard?.iotConnected ? (
            <HiOutlineDeviceMobile size={14} style={{ marginRight: 4 }} />
          ) : (
            <MdMobileOff style={{ marginRight: 4 }} />
          )} */}
      </PStyled>
    ),
    conditionalCellStyles: [
      {
        when: (row: any) => row?.calculatedDashboard?.iotConnected,
        style: {
          // backgroundColor: "rgba(63, 195, 128, 0.9)",
          color: 'green',
          '&:hover': {
            cursor: 'pointer',
          },
        },
      },
      {
        when: (row: any) => !row?.calculatedDashboard?.iotConnected,
        style: {
          // backgroundColor: "rgba(63, 195, 128, 0.9)",
          color: 'red',
          '&:hover': {
            cursor: 'pointer',
          },
        },
      },
      {
        when: (row: any) => row?.calculatedDashboard === null,
        style: {
          // backgroundColor: "rgba(63, 195, 128, 0.9)",
          color: 'gray',
          '&:hover': {
            cursor: 'pointer',
          },
        },
      },
    ],
  },
  {
    name: 'Registration Date',
    selector: (row) => row?.regDate ? moment(row?.regDate).format('DD MMM YYYY') : '--',
    sortable: true,
    width: '120px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'regDate',
  },
  {
    name: 'Vehicle Make & Model',
    selector: (row) => `${row.vehicleModelDetails.manufacturer_name} ${row.vehicleModelDetails.model_name}`,
    sortable: true,
    width: '150px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicleModelDetails.manufacturer_name',
  },
  {
    name: 'Vehicle Category',
    selector: (row) => row.vehicleModelDetails.vehicle_category,
    sortable: true,
    width: '150px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicleModelDetails.vehicle_category',
  },
  {
    name: 'City',
    selector: (row) => row.fleetRequestDetails?.city ?? '',
    sortable: true,
    width: '100px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'fleetRequestDetails.city',
  },
  {
    name: 'Master IoT Status',
    selector: (row: any) => row?.connectivityStatus ?? '--',
    sortable: true,
    width: '150px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'connectivityStatus',
    cell: (row: any) => (
      <div className="text-center w-100">{row?.connectivityStatus ?? '--'}</div>
    ),
  },
  {
    name: 'Sub IoT Status',
    sortable: false,
    width: '200px',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => <SubStatusBadge row={row} />,
  },
  {
    name: 'State of Charge',

    selector: (row: any) =>
      row?.calculatedDashboard?.batteryPercentage ? `${row?.calculatedDashboard?.batteryPercentage}%` : '--',
    sortable: true,
    width: '120px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'calculatedDashboard.batteryPercentage',
  },
  {
    name: 'Daily Distance Travelled',

    selector: (row: any) =>
      row?.calculatedDashboard?.distanceTravelledToday != null
        ? row?.calculatedDashboard?.distanceTravelledToday?.toFixed(0)
        : '--',
    sortable: true,
    width: '180px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'calculatedDashboard.distanceTravelledToday',
  },
  {
    name: 'Immobilization Status',
    selector: (row: any) => row?.immobilization_status, // Use selector for sorting
    cell: (row: any) => {
      // Fetch user from localStorage inside the cell renderer to ensure it's fresh.
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      return getImmobilizationStatusText(row?.immobilization_status, row?.immobilized_by, user?.roles);
    },
    width: '180px',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Asset Category',
    selector: (row: any) => row?.asset_category ?? '--',
    sortable: true,
    width: '180px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'asset_category',
  },
];
export const BatteryVehicleInventoryListingColumns: TableColumn<VehicleInventoryOutput>[] = [
  {
    name: 'Number',
    // selector: (row) => row?.reg_no ?? "",
    selector: (row) => {
      const regNo = row?.reg_no ?? '';
      const someOtherValue = row?.calculatedDashboard?.iotConnected ? 'Connected' : 'Disconnected';
      return `${regNo} - ${someOtherValue}`;
    },
    sortable: true,
    width: '200px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicle_id',
    cell: (row: any) => (
      <PStyled>
        {row?.calculatedDashboard?.iotConnected ? (
          <HiOutlineDeviceMobile size={14} style={{ marginRight: 4 }} />
        ) : (
          <MdMobileOff style={{ marginRight: 4 }} />
        )}
        <p
          onClick={() => handleCellClick(row)}
          style={{
            color: '#555459',
            fontSize: '0.75rem',
            marginRight: '5px',
            maxWidth: '100px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            flex: 1,
          }}
        >
          {row?.reg_no ?? ''}
        </p>
        <span
          onClick={() => handleCopy(row?.reg_no ?? '')}
          style={{
            display: 'flex',
            alignItems: 'center',
            height: '30px',
            width: '30px',
            cursor: 'pointer',
            marginLeft: '5px',
          }}
        >
          <FaCopy color="#125EAF" />
        </span>
        {/* {row?.calculatedDashboard?.iotConnected ? (
            <HiOutlineDeviceMobile size={14} style={{ marginRight: 4 }} />
          ) : (
            <MdMobileOff style={{ marginRight: 4 }} />
          )} */}
      </PStyled>
    ),
    conditionalCellStyles: [
      {
        when: (row: any) => row?.calculatedDashboard?.iotConnected,
        style: {
          // backgroundColor: "rgba(63, 195, 128, 0.9)",
          color: 'green',
          '&:hover': {
            cursor: 'pointer',
          },
        },
      },
      {
        when: (row: any) => !row?.calculatedDashboard?.iotConnected,
        style: {
          // backgroundColor: "rgba(63, 195, 128, 0.9)",
          color: 'red',
          '&:hover': {
            cursor: 'pointer',
          },
        },
      },
      {
        when: (row: any) => row?.calculatedDashboard === null,
        style: {
          // backgroundColor: "rgba(63, 195, 128, 0.9)",
          color: 'gray',
          '&:hover': {
            cursor: 'pointer',
          },
        },
      },
    ],
  },
  {
    name: 'Vehicle Make & Model',
    selector: (row) => `${row.vehicleModelDetails.manufacturer_name} ${row.vehicleModelDetails.model_name}`,
    sortable: true,
    width: '150px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicleModelDetails.manufacturer_name',
  },
  {
    name: 'Vehicle Category',
    selector: (row) => row.vehicleModelDetails.vehicle_category,
    sortable: true,
    width: '150px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicleModelDetails.vehicle_category',
  },
  {
    name: 'City',
    selector: (row) => row.city ?? '',
    sortable: true,
    width: '100px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'city',
  },
  {
    name: 'Master Status',
    selector: (row: any) => row?.connectivityStatus ?? '--',
    sortable: true,
    width: '150px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'connectivityStatus',
    cell: (row: any) => (
      <div className="text-center w-100">{row?.connectivityStatus ?? '--'}</div>
    ),
  },
  {
    name: 'Sub Status',
    sortable: false,
    width: '200px',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => 
    <SubStatusBadge row={row} />
  },
  {
    name: 'State of Charge',

    selector: (row: any) =>
      row?.calculatedDashboard?.batteryPercentage ? `${row?.calculatedDashboard?.batteryPercentage}%` : '--',
    sortable: true,
    width: '120px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'calculatedDashboard.batteryPercentage',
  },
  {
    name: 'Daily Distance Travelled',

    selector: (row: any) =>
      row?.calculatedDashboard?.distanceTravelledToday != null
        ? row?.calculatedDashboard?.distanceTravelledToday?.toFixed(0)
        : '--',
    sortable: true,
    width: '180px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'calculatedDashboard.distanceTravelledToday',
  },
];
export type FleetRequestDataType = {
  id: number;
  requestId: number;
  customerName: string;
  requestDate: string;
  city: string;
  vehicleCategory: string;
  vehicleMakeModel: string;
  vehicleRequirement: string;
  reqDate: string;
  status: string;
  estDeliveryDate: string;
};

// export type DataRowType = {
//   id: number;
//   number: string;
//   vehicleMake: string;
//   category: string;
//   customerName: string;
//   city: string;
//   vehicleStatus: string;
//   IOTDeviceStatus: boolean;
//   stateOfCharge: string;
//   dailyDistanceTravelled: string;
//   batteryTemp: string;
//   vehicleUtilization: string;
//   alerts: string;
// };

export type FleetRequirementType = {
  requestID: string;
  requestDate: string;
  city: string;
  vehicleCategory: string;
  vehicleMakeModel: string;
  vehicleRequirement: string;
  requirementDate: string;
  status: string;
  estDeliveryDate: string;
};
export type ExistingModelType = {
  vehicle_model_id?: string | undefined;
  model_id?: string;
  model_name: string;
  manufacturer_name: string;
  vehicle_category: string;
  vehicle_images?: any;
  status?: number;
  created_date: string;
  modified_date?: string;
};
export const ExistingModelColumns: TableColumn<ExistingModelType>[] = [
  {
    name: 'Model Id',
    selector: (row) => row.vehicle_model_id ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicle_model_id',
  },
  {
    name: 'Vehicle Model',
    selector: (row) => row.model_name,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'model_name',
  },
  {
    name: 'Manufacturer Name',
    selector: (row) => row.manufacturer_name,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'manufacturer_name',
  },
  {
    name: 'Category',
    selector: (row) => row.vehicle_category,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicle_category',
  },
  {
    name: 'Date Added',
    selector: (row) => moment(row.created_date).format('DD-MMM-YY'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'created_date',
  },
];

export const FleetRequirementColumns: TableColumn<FleetRequirementType>[] = [
  {
    name: 'Request ID',
    selector: (row) => row.requestID,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Request Date',
    selector: (row) => row.requestDate,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'City',
    selector: (row) => row.city,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Category',
    selector: (row) => row.vehicleCategory,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Make & Model',
    selector: (row) => row.vehicleMakeModel,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Requirement',
    selector: (row) => row.vehicleRequirement,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Requirement Date',
    selector: (row) => row.requirementDate,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Status',
    selector: (row) => row.status,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Est Delivery Date',
    selector: (row) => row.estDeliveryDate,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];
export const FleetRequirementData: FleetRequirementType[] = [
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
  {
    requestID: '232424441',
    requestDate: '24/12/21',
    city: 'Mumbai',
    vehicleCategory: 'LCV',
    vehicleMakeModel: 'Grevol Evaum',
    vehicleRequirement: 'Grevol Evaum',
    requirementDate: '24/01/22',
    status: 'Complete KYB',
    estDeliveryDate: '20/01/22',
  },
];
export type ReportType = {
  vehicleNumber?: string | null;
  vehicleMakeAndModel?: string | null;
  category?: string | null;
  from_date?: string | null;
  to_date?: string | null;
  city?: string | null;
  odometer_end_reading?: number | null;
  extra_km_travelled?: number | null;
  extra_charge_amount?: number | null;
  monthly_km_reading?: number | null;
  reg_no?: String | null;
  vehicle_category?: any;
  model_ids?: any;
};

export const ReportColumns: TableColumn<ReportType>[] = [
  // {
  //   name: "Data Range",
  //   selector: (row: any) =>
  //     row.from_date !== null &&
  //     row.from_date !== "" &&
  //     row.to_date !== null &&
  //     row.to_date !== ""
  //       ? row.from_date && row.to_date
  //       : "--",
  //   sortable: true,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  //   cell: (row: any) => (
  //     <>
  //       {moment(row.from_date).format("DD/MM/YY")}-{" "}
  //       {moment(row.to_date).format("DD/MM/YY")}
  //     </>
  //   ),
  // },
  {
    name: 'Vehicle No.',
    selector: (row: any) => row.vehicleNumber ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Make & Model',
    selector: (row: any) => row.vehicleMakeAndModel ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Category',
    selector: (row: any) => row.category ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'City',
    selector: (row: any) => row.city ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Month',
    selector: (row: any) => row.month ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Odometer Reading',
    selector: (row: any) => (row.odometer_end_reading !== null ? row.odometer_end_reading : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => <div>{parseInt(row.odometer_end_reading ?? 0)} Km</div>,
  },
  {
    name: 'Distance Travelled',
    selector: (row: any) => (row.monthly_km_reading != null ? row.distance_travelled : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => <div>{parseInt(row.distance_travelled ?? 0)} Km</div>,
    conditionalCellStyles: [
      {
        when: (row: any) => row.distance_travelled.toFixed(2) >= 5000,
        style: {
          // backgroundColor: "rgba(63, 195, 128, 0.9)",
          color: 'red',
        },
      },
    ],
  },
  {
    name: 'Extra Usage',
    selector: (row: any) => (row.extra_km_travelled != null ? row.extra_km_travelled.toFixed(2) : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => <div>{row.extra_km_travelled} Km</div>,
  },
  {
    name: 'Extra Charge',
    selector: (row: any) => (row.extra_charge_amount != null ? row.extra_charge_amount.toFixed(2) : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export const ReportColumnsWithCustomer: TableColumn<ReportType>[] = [
  // {
  //   name: "Data Range",
  //   selector: (row: any) =>
  //     row.from_date !== null &&
  //     row.from_date !== "" &&
  //     row.to_date !== null &&
  //     row.to_date !== ""
  //       ? row.from_date && row.to_date
  //       : "--",
  //   sortable: true,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  //   cell: (row: any) => (
  //     <>
  //       {moment(row.from_date).format("DD/MM/YY")}-{" "}
  //       {moment(row.to_date).format("DD/MM/YY")}
  //     </>
  //   ),
  // },
  {
    name: 'Vehicle No.',
    selector: (row: any) => row.vehicleNumber ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Make & Model',
    selector: (row: any) => row.vehicleMakeAndModel ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Category',
    selector: (row: any) => row.category ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Customer Name',
    selector: (row: any) => row?.customer ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => <div className="text-left w-100">{row?.customer ?? '--'}</div>,
  },
  {
    name: 'City',
    selector: (row: any) => row.city ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Month',
    selector: (row: any) => row.month ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Odometer Reading',
    selector: (row: any) => (row.odometer_end_reading !== null ? row.odometer_end_reading : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => <div>{parseInt(row.odometer_end_reading ?? 0)} Km</div>,
  },
  {
    name: 'Distance Travelled',
    selector: (row: any) => (row.monthly_km_reading !== null ? row.distance_travelled : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => <div>{parseInt(row.distance_travelled ?? 0)} Km</div>,
    conditionalCellStyles: [
      {
        when: (row: any) => parseInt(row.distance_travelled) >= 5000,
        style: {
          // backgroundColor: "rgba(63, 195, 128, 0.9)",
          color: 'red',
        },
      },
    ],
  },
  {
    name: 'Extra Usage',
    selector: (row: any) => (row.extra_km_travelled != null ? row.extra_km_travelled.toFixed(2) : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => (
      <div>{row.extra_km_travelled != null ? row.extra_km_travelled.toFixed(2) : '--'} Km</div>
    ),
  },
  {
    name: 'Extra Charge',
    selector: (row: any) => (row.extra_charge_amount !== null ? row.extra_charge_amount.toFixed(2) : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

const formatNumber = (value: any) => {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export type DriverDataType = {
  driver_id: string;
  phone_no: string;
  dco_code: string;
  entity: string;
  vehicle_model_name: string;
  vehicle_no: string;
  vehicle_type: string;
  date_of_deployment: string | null;
  status: string;
};
export const driverDataColumns: TableColumn<DriverDataType>[] = [
  {
    name: 'Phone Number',
    selector: (row: any) => row?.phone_no ?? '--',
    sortable: false,
    minWidth: '130px',
    compact: true,
    center: true,
    wrap: false,
  },
  {
    name: 'DCO Code',
    selector: (row: any) => row?.dco_code ?? '--',
    sortable: false,
    minWidth: '100px',
    compact: true,
    center: true,
    wrap: false,
  },
  {
    name: 'Vehicle Model',
    selector: (row: any) => row?.vehicle_model_name || '--',
    sortable: false,
    minWidth: '120px',
    compact: true,
    center: true,
    wrap: false,
  },
  {
    name: 'Registration Number',
    selector: (row: any) => row.vehicle_reg_no || '--',
    sortable: false,
    minWidth: '160px',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Chasis Number',
    selector: (row: any) => row?.chasis_no || '--',
    sortable: false,
    minWidth: '190px',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Lease Start Date',
    selector: (row: any) => row?.date_of_deployment ?? '--',
    sortable: true,
    minWidth: '150px',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'date_of_deployment',
    cell: (row, rowIndex, column, id) => (
      <div className="d-flex justify-content-between w-100 mx-3">
        <span>{row?.date_of_deployment ? moment(row?.date_of_deployment).format('DD MMM YYYY') : '-'}</span>
        {row?.date_of_deployment && (
          <span>
            <CiCalendar size={16} />
          </span>
        )}
      </div>
    ),
  },
];

export type VehicleAlertType = {
  alertId?: string | null;
  timeStamp?: string | null;
  alertSource?: string | null;
  priority?: string | null;
  description?: string | null;
  vehicleNumber?: string | null;
  vehicleMake?: string | null;
  alertType?: string | null;
  chassisNumber?: string | null;
};

export const VehicleAlertColumns: TableColumn<VehicleAlertType>[] = [
  // {
  //   name: "Alert ID",
  //   selector: (row) => row.alertId,
  //   sortable: true,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
  {
    name: 'Timestamp',
    selector: (row: any) => row.timeStamp,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Alert Source',
    selector: (row: any) => row.alertSource,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    // headerStyle: (selector, id) => {
    //   return { textAlign: "center" }; // removed partial line here
    // },
  },
  {
    name: 'Priority',
    selector: (row: any) => row.priority,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => (
      <div className="d-flex gap-1 align-items-center">
        <div
          className={`flex-center dotbefore ${
            row.priority === 'high' ? 'red-dot' : row.priority === 'low' ? 'orange-dot' : 'green-dot'
          }`}
        ></div>
        <div style={{ whiteSpace: 'nowrap' }}>{row.priority}</div>
      </div>
    ),
  },
  {
    name: 'Description',
    selector: (row: any) => row.description,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export const VehicleAlertData: VehicleAlertType[] = [
  {
    alertId: 'TC-324BL2',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL3',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'Medium',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL4',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'Low',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'Deep Discharge',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL5',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'Low',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL6',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'Faults',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL7',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL8',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'Medium',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL9',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL10',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL11',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL12',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL13',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL14',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
  {
    alertId: 'TC-324BL15',
    timeStamp: '4:30 pm - 05/04/21',
    alertSource: 'Motor Controller',
    priority: 'High',
    description: 'Lorem ipsum dolor sit amet xyz abcdef',
    alertType: 'High Battery Temperature',
    vehicleMake: 'Grevol Evaum',
    vehicleNumber: 'MH12AB4116',
  },
];

export type PermissionColumnType = {
  Module?: any;
  admin?: JSX.Element;
  sales?: JSX.Element;
  operations?: JSX.Element;
  finance?: JSX.Element;
  fleet_Operator?: JSX.Element;
  lender?: JSX.Element;
  oem?: JSX.Element;
};

export const PermissionColumn: TableColumn<PermissionColumnType>[] = [
  {
    name: 'Module',
    selector: (row: any) => row.Module,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Admin',
    selector: (row: any) => row.admin,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Sales',
    selector: (row: any) => row.sales,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Operations',
    selector: (row: any) => row.operations,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Finance',
    selector: (row: any) => row.finance,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Fleet Operator',
    selector: (row: any) => row.fleet_Operator,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Lender',
    selector: (row: any) => row.lender,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'OEM',
    selector: (row: any) => row.oem,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export type MemberColumnType = {
  name?: string | undefined;
  email?: string | undefined;
  assignRole?: any;
  status?: string | null;
  last_login?: string | undefined;
  id?: number;
  current_role?: number;
  role?: any;
};
export type BlockedColumnType = {
  name?: string | undefined;
  email?: string | undefined;
  assignRole?: any;
  last_login?: string | undefined;
  id?: number;
  role?: any;
  current_role?: number;
};

const fifteenDaysAgo = moment().subtract(15, 'days');

export const MemberPanelColumn: TableColumn<MemberColumnType>[] = [
  {
    name: 'Name',
    selector: (row: any) => row.username ?? '--',
    sortable: false,
    compact: true,
    width: 'auto',
    wrap: true,
    cell: (row: any) => (
      <div className="text-left w-100" style={{ paddingLeft: '3rem' }}>
        {row.username ?? '--'}
      </div>
    ),
  },
  {
    name: 'Email Address',
    selector: (row: any) => row.email ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: false,
    wrap: true,
    cell: (row: any) => (
      <div className="text-left w-100" style={{ paddingLeft: '2rem' }}>
        {row.email ?? '--'}
      </div>
    ),
  },
  {
    name: 'Assign Role',
    selector: (row: any) => row.role,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => (
      <div style={{ paddingLeft: '2rem' }} className="w-100">
        {row.role === 3 || row.role === 6 ? (
          <MemberRowDropDown row={row} column={'Assign Role'} isDisabled={true} />
        ) : (
          <MemberRowDropDown row={row} column={'Assign Role'} isDisabled={false} />
        )}
      </div>
    ),
  },
  {
    name: 'Status',
    selector: (row: any) => row.status,
    sortable: false,
    width: '10%',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => (
      <div
        className="role_padding_admin w-100"
        style={{
          marginLeft: '2rem',
          backgroundColor:
            row.last_login === null && row.status === 'approved'
              ? '#efc9bf'
              : row.last_login !== null
                ? moment(row.last_login).format('YYYY-MM-DD') <= fifteenDaysAgo.format('YYYY-MM-DD')
                  ? '#efc9bf'
                  : row.status === 'accepted'
                    ? '#CBEFBF'
                    : row.status === 'approved'
                      ? '#CBEFBF'
                      : row.status === 'pending'
                        ? '#f2ad3026'
                        : '#F2F2F2'
                : row.status === 'accepted'
                  ? '#CBEFBF'
                  : row.status === 'approved'
                    ? '#CBEFBF'
                    : row.status === 'pending'
                      ? '#f2ad3026'
                      : '#F2F2F2',
          border: 'none',
          borderRadius: '50px',
        }}
      >
        {row.last_login === null && row.status === 'approved'
          ? 'Inactive'
          : row.last_login !== null
            ? moment(row.last_login).format('YYYY-MM-DD') <= fifteenDaysAgo.format('YYYY-MM-DD')
              ? 'Inactive'
              : row.status === 'accepted'
                ? 'Active'
                : row.status === 'approved'
                  ? 'Active'
                  : row.status === 'pending'
                    ? 'Pending'
                    : row.status === 'invited'
                      ? 'Invited'
                      : row.status
            : row.status === 'accepted'
              ? 'Active'
              : row.status === 'approved'
                ? 'Active'
                : row.status === 'pending'
                  ? 'Pending'
                  : row.status === 'invited'
                    ? 'Invited'
                    : row.status}
      </div>
    ),
  },
];
export const BlockedPanelColumn: TableColumn<BlockedColumnType>[] = [
  {
    name: 'Name',
    selector: (row: any) => row.username,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Email Address',
    selector: (row: any) => row.email,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Assign Role',
    selector: (row: any) => row.role,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => (
      <>
        <MemberRowDropDown row={row} column={'Assign Role'} isDisabled={true} />
      </>
    ),
  },
];
export const AdminPanelData: MemberColumnType[] = [
  {
    name: 'Ravi Kumar',
    email: 'ravikumar@alt-mobility.com',
    assignRole: 'Sales',
    status: 'On-board',
  },
  {
    name: 'Ravi Kumar',
    email: 'ravikumar@alt-mobility.com',
    assignRole: 'OEM',
    status: 'Inactive',
  },
  {
    name: 'Ravi Kumar',
    email: 'ravikumar@alt-mobility.com',
    assignRole: 'Lender',
    status: 'On-board',
  },
  {
    name: 'Ravi Kumar',
    email: 'ravikumar@alt-mobility.com',
    assignRole: 'Fleet Operator',
    status: 'Inactive',
  },
  {
    name: 'Ravi Kumar',
    email: 'ravikumar@alt-mobility.com',
    assignRole: 'Sales',
    status: 'On-board',
  },
  {
    name: 'Ravi Kumar',
    email: 'ravikumar@alt-mobility.com',
    assignRole: 'Lender',
    status: 'Inactive',
  },
  {
    name: 'Ravi Kumar',
    email: 'ravikumar@alt-mobility.com',
    assignRole: 'Fleet Operator',
    status: 'On-board',
  },
  {
    name: 'Ravi Kumar',
    email: 'ravikumar@alt-mobility.com',
    assignRole: 'Sales',
    status: 'Inactive',
  },
];

export type VehiclesAlertColumnType = {
  vehicle_id?: string;
  alert_type?: string;
  message?: string;
  status?: string;
  value?: string;
  created_at?: string;
  updated_at?: string;
  vehicle?: any;
  vehicleModelDetails?: any;
};

export const VehiclesAlertColumns: TableColumn<VehiclesAlertColumnType>[] = [
  {
    name: 'Vehicle ID',
    selector: (row: any) => row.vehicle_id ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicle_id',
    cell: (row) => <div style={{ padding: '0px 0.2rem' }}>{row.vehicle_id ?? '--'}</div>,
  },
  {
    name: 'Registration no',
    selector: (row: any) => row.vehicle.reg_no ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicle.reg_no',
    cell: (row) => <div style={{ padding: '0px 0.2rem' }}>{row.vehicle.reg_no ?? '--'}</div>,
  },
  {
    name: 'Make & Model',
    selector: (row) =>
      `${row.vehicle.vehicleModelDetails.manufacturer_name} ${row.vehicle.vehicleModelDetails.model_name}`,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'vehicle.vehicleModelDetails.model_name',
    cell: (row) => (
      <div style={{ padding: '0px 0.5rem' }}>
        {`${row.vehicle.vehicleModelDetails.manufacturer_name} ${row.vehicle.vehicleModelDetails.model_name}`}
      </div>
    ),
  },
  {
    name: 'Alert Type',
    selector: (row: any) => row.alert_type ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'alert_type',
    cell: (row) => <div style={{ padding: '0px 0.5rem' }}>{row.alert_type ?? '--'}</div>,
  },
  {
    name: 'Message',
    selector: (row: any) => row.message ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'message',
    cell: (row) => <div style={{ padding: '0px 0.5rem' }}>{row.message ?? '--'}</div>,
  },
];

export const AlertColumns: TableColumn<VehicleAlertType>[] = [
  {
    name: 'Alert ID',
    selector: (row: any) => row.alertId ?? '--',
    sortable: true,
    width: '10%',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Timestamp',
    selector: (row: any) => row.timeStamp ?? '--',
    sortable: true,
    width: '15%',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => moment(row.timeStamp).format('h:mm A - DD/MM/YYYY '),
  },
  {
    name: 'Vehicle Number',
    selector: (row: any) => row.vehicleNumber ?? '--',
    sortable: true,
    width: '15%',
    compact: true,
    center: true,
    wrap: true,
    // headerStyle: (selector, id) => {
    //   return { textAlign: "center" }; // removed partial line here
    // },
  },
  {
    name: 'Vehicle Make',
    selector: (row: any) => row.vehicleMake ?? '--',
    sortable: true,
    width: '10%',
    compact: true,
    center: true,
    wrap: true,
    // headerStyle: (selector, id) => {
    //   return { textAlign: "center" }; // removed partial line here
    // },
  },
  {
    name: 'Priority',
    selector: (row: any) => row.priority ?? '--',
    sortable: true,
    width: '10%',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => (
      <div
        className={`flex-center dotbefore ${
          row.priority === 'high' ? 'red-dot' : row.priority === 'medium' ? 'orange-dot' : 'green-dot'
        }`}
      >
        {row.priority}
      </div>
    ),
  },
  {
    name: 'Alert Type',
    selector: (row: any) => row.alertType ?? '--',
    sortable: true,
    width: '15%',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => (
      <div className="text-left w-100">
        {row.alertType === 'serviceRequestRaised' && (
          <div className="d-flex gap-3">
            <img src={serviceRequestRaised} style={{ paddingLeft: '13px' }} alt="" />{' '}
            <span className="tooltiptext">Vehicle Service</span>
          </div>
        )}
        {row.alertType === 'roadSideAssistanceRequested' && (
          <div className="d-flex gap-3">
            <img src={RoadAssistance} style={{ paddingLeft: '13px' }} alt="" />{' '}
            <span className="tooltiptext">Road Side Assistance</span>
          </div>
        )}
        {row.alertType === 'deepDischarge' && (
          <div className="d-flex gap-3">
            <img src={DeepDischarge} style={{ paddingLeft: '5px' }} alt="" />{' '}
            <span className="tooltiptext">Deep Discharge</span>
          </div>
        )}
        {row.alertType === 'insuranceClaimRaised' && (
          <div className="d-flex gap-3">
            <img src={InsuranceClaim} style={{ paddingLeft: '13px' }} alt="" />{' '}
            <span className="tooltiptext">Vehicle Insurance Claim</span>
          </div>
        )}
        {row.alertType === 'batteryLow' && (
          <div className="d-flex gap-3">
            <img src={LowBattery} alt="" /> <span className="tooltiptext">Low Battery</span>
          </div>
        )}
        {row.alertType === 'highTemperature' && (
          <div className="d-flex gap-3">
            <img src={HighTemperature} style={{ paddingLeft: '13px' }} alt="" />{' '}
            <span className="tooltiptext">High Temperature</span>
          </div>
        )}
        {row.alertType === 'vehicleAssigned' && (
          <div className="d-flex gap-3">
            <img src={vehicleAssigned} style={{ paddingLeft: '15px' }} alt="" />{' '}
            <span className="tooltiptext">Vehicle Assigned</span>
          </div>
        )}
        {row.alertType === 'test' && (
          <div className="d-flex gap-3">
            <img src={vehicleTest} style={{ paddingLeft: '13px' }} alt="" />{' '}
            <span className="tooltiptext">Vehicle Test</span>
          </div>
        )}
        {row.alertType === 'serviceDue' && (
          <div className="d-flex gap-3">
            <img src={ServiceDue} style={{ paddingLeft: '13px' }} alt="" />{' '}
            <span className="tooltiptext">Service Due</span>
          </div>
        )}
        {row.alertType === 'selfAudit' && (
          <div className="d-flex gap-3">
            <img src={vehicleAudit} style={{ paddingLeft: '13px' }} alt="" />{' '}
            <span className="tooltiptext">Vehicle Audit</span>
          </div>
        )}
      </div>
    ),
  },
  {
    name: 'Description',
    selector: (row: any) => row.description ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => <div className="text-left w-100">{row.description ?? '--'}</div>,
  },
];

//   {
//     id: 1,
//     number: "MRDH-123451",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: `54`,
//     alerts: "54",
//   },
//   {
//     id: 2,
//     number: "MRDH-123452",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: false,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
//   {
//     id: 3,
//     number: "MRDH-123453",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
//   {
//     id: 4,
//     number: "MRDH-123454",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
//   {
//     id: 5,
//     number: "MRDH-123455",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "idle",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
//   {
//     id: 6,
//     number: "MRDH-123456",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
//   {
//     id: 7,
//     number: "MRDH-123457",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
//   {
//     id: 8,
//     number: "MRDH-123458",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
//   {
//     id: 9,
//     number: "MRDH-123459",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
//   {
//     id: 10,
//     number: "MRDH-1234510",
//     vehicleMake: "mrdh-2rafag",
//     category: "TWO",
//     customerName: "Customer Name ABC",
//     city: "Ahmedabad",
//     vehicleStatus: "moving",
//     IOTDeviceStatus: true,
//     stateOfCharge: "54%",
//     dailyDistanceTravelled: "45 km",
//     batteryTemp: "23 C",
//     vehicleUtilization: "54%",
//     alerts: "54",
//   },
// ];
export type DriverInfotype = {
  name: string | null;
  cust_id: number | null;
  id: number;
  phoneNo?: string | undefined;
  kycStatus?: string | undefined;
  city?: string | undefined;
  category: string | undefined;
  reg_no: string | undefined;
  model_name?: string | undefined;
  manufacturer_name?: string | undefined;
  chassis_no?: string | undefined;
  customer_name?: string | undefined;
  drivers_license?: string | null;
  pan_card?: string | undefined;
  aadhar_card?: string | undefined;
  vehicleAudits?: any;
};

//   {
//     name: "Vikas Yadav",
//     mobile_no: 9819635471,
//     vechile_name: "Not assigned",
//     vechile_no: "Not assigned",
//     category: "Not assigned",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "N.A",
//     actions: "Link Vechile",
//   },
//   {
//     name: "Ravi Kumar",
//     mobile_no: 9819635471,
//     vechile_name: "Altigreen NeEv HDX",
//     vechile_no: "KA51 AK 1235",
//     category: "3W",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "Submitted",
//     actions: "Unlink Vehicle",
//   },
//   {
//     name: "Vikas Yadav",
//     mobile_no: 9819635471,
//     vechile_name: "Not assigned",
//     vechile_no: "Not assigned",
//     category: "Not assigned",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "N.A",
//     actions: "Link Vechile",
//   },
//   {
//     name: "Vikas Yadav",
//     mobile_no: 9819635471,
//     vechile_name: "Not assigned",
//     vechile_no: "Not assigned",
//     category: "Not assigned",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "N.A",
//     actions: "Link Vechile",
//   },
//   {
//     name: "Ravi Kumar",
//     mobile_no: 9819635471,
//     vechile_name: "Altigreen NeEv HDX",
//     vechile_no: "KA51 AK 1235",
//     category: "3W",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "Pending",
//     actions: "Unlink Vehicle",
//   },
//   {
//     name: "Ravi Kumar",
//     mobile_no: 9819635471,
//     vechile_name: "Altigreen NeEv HDX",
//     vechile_no: "KA51 AK 1235",
//     category: "3W",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "Pending",
//     actions: "Unlink Vehicle",
//   },
//   {
//     name: "Vikas Yadav",
//     mobile_no: 9819635471,
//     vechile_name: "Not assigned",
//     vechile_no: "Not assigned",
//     category: "Not assigned",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "N.A",
//     actions: "Link Vechile",
//   },
//   {
//     name: "Vikas Yadav",
//     mobile_no: 9819635471,
//     vechile_name: "Not assigned",
//     vechile_no: "Not assigned",
//     category: "Not assigned",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "N.A",
//     actions: "Link Vechile",
//   },
//   {
//     name: "Ravi Kumar",
//     mobile_no: 9819635471,
//     vechile_name: "Altigreen NeEv HDX",
//     vechile_no: "KA51 AK 1235",
//     category: "3W",
//     customer_name: "Zypp Electric",
//     vehicle_audit: "Pending",
//     actions: "Unlink Vehicle",
//   },
// ];
export type VehicleServiceHistory = {
  serviceID: string;
  type: string;
  date: string;
  duration: string;
  payment: string;
  amount: string;
  report: any;
};

export const VehicleServiceHistoryCol: TableColumn<VehicleServiceHistory>[] = [
  {
    name: 'Service ID',
    selector: (row) => row.serviceID,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Type',
    selector: (row) => row.type,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Date',
    selector: (row) => row.date,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Duration',
    selector: (row) => row.duration,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Payment',
    selector: (row) => row.payment,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Amount',
    selector: (row) => row.amount,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Report',
    selector: (row) => row.report,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export const VehicleServiceHistoryData: VehicleServiceHistory[] = [
  {
    serviceID: '12sd45',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd46',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd47',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd48',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd49',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd50',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd51',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd52',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd53',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd54',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd55',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
  {
    serviceID: '12sd56',
    type: 'Scheduled',
    date: '23/12/22',
    duration: 'Duration here',
    payment: 'Paid',
    amount: 'Amount',
    report: 'link here',
  },
];

export type VehicleTrip = {
  startTime: string;
  tripDistance: string;
  maxSpeed: string;
  batteryUtilization: string;
  tripEfficiency: string;
  tripTime: string;
  driverScore: string;
};

export const VehicleTripCol: TableColumn<VehicleTrip>[] = [
  {
    name: 'Start Time',
    selector: (row) => row.startTime,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Trip Distance',
    selector: (row) => row.tripDistance,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Max Speed',
    selector: (row) => row.maxSpeed,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Battery Utilization',
    selector: (row) => row.batteryUtilization,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Trip Efficiency',
    selector: (row) => row.tripEfficiency,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Trip Time',
    selector: (row) => row.tripTime,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Driver Score',
    selector: (row) => row.driverScore,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export const VehicleTripData: VehicleTrip[] = [
  {
    startTime: '4:30 - 03/05/21',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/22',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/23',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/24',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/25',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/26',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/27',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/28',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/29',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/30',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/05/31',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
  {
    startTime: '4:30 - 03/06/01',
    tripDistance: '30 km',
    maxSpeed: '90 kmph',
    batteryUtilization: '10 %',
    tripEfficiency: '70 Wh/km',
    tripTime: '2 hours',
    driverScore: '7.5',
  },
];

export type DashboardAssetCategory = {
  category: string;
  active: number | string;
  inactive: number | string;
  dueForService: number | string;
  beingServiced: number | string;
  utilization: string | number;
  totalCount?: number; // Optional to handle backward compatibility
};

export const DashboardAssetCategoryColumns: TableColumn<DashboardAssetCategory>[] = [
  {
    name: 'Category',
    selector: (row) => row.category,
    cell: (row) => {
      if (row.category === '2') {
        return (
          <>
            <RiEBike2Line
              style={{
                width: 24,
                height: 24,
                color: '#F2AD30',
                margin: '0.125rem',
              }}
            />
            &nbsp;<div style={{ fontSize: 'small' }}>(2W)</div>
          </>
        );
      } else if (row.category === '3') {
        return (
          <>
            <img src={ThreeWheeler} alt="" /> &nbsp;
            <div style={{ fontSize: 'small' }}>(3W)</div>
          </>
        );
      } else {
        return (
          <>
            <img src={ThreeWheeler} alt="" /> &nbsp;
            <div style={{ fontSize: 'small' }}>(4W)</div>
          </>
        );
      }
    },
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Active',
    selector: (row) => row.active,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Inactive',
    selector: (row) => row.inactive,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Due for Service',
    selector: (row) => row.dueForService,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Being Serviced',
    selector: (row) => row.beingServiced,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Utilization (%)',
    selector: (row) =>
      row.active === 0 && row.beingServiced === 0 && row.dueForService === 0 ? 0 : row.utilization,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export const DashboardAssetCategoryData: DashboardAssetCategory[] = [
  {
    category: '2',
    active: '--',
    inactive: '--',
    dueForService: '--',
    beingServiced: '--',
    utilization: '--',
  },
  {
    category: '4',
    active: '--',
    inactive: '--',
    dueForService: '--',
    beingServiced: '--',
    utilization: '--',
  },
];

export type Contract = {
  agreementId: string;
  customerName: string;
  vehicleType: string;
  makeAndModel: string;
  fleetSize: number;
  city: string;
  monthlyLease: string;
  leaseStartDate: string;
  period: string;
  ltv: string;
  contractProgress: string;
  trackRecord: number;
};

export const ContractColumns: TableColumn<Contract>[] = [
  {
    name: 'Agreement ID',
    selector: (row) => row.agreementId,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Customer Name',
    selector: (row) => row.customerName,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Type',
    selector: (row) => row.vehicleType,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Make & Model',
    selector: (row) => row.makeAndModel,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Fleet Size',
    selector: (row) => row.fleetSize,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'City',
    selector: (row) => row.city,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Monthly Lease',
    selector: (row) => row.monthlyLease,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Lease \nStart Date',
    selector: (row) => row.leaseStartDate,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Period',
    selector: (row) => row.period,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'LTV',
    selector: (row) => row.ltv,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Contract Progress',
    selector: (row) => row.contractProgress,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Track Record',
    selector: (row) => row.trackRecord,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => <div className={`flex-center`}>{row.trackRecord} %</div>,
    conditionalCellStyles: [
      {
        when: (row) => row.trackRecord >= 65,
        style: {
          color: '#0b7a3a',
        },
      },
      {
        when: (row) => row.trackRecord < 65 && row.trackRecord >= 35,
        style: {
          color: '#fd6825',
        },
      },
      {
        when: (row) => row.trackRecord < 35,
        style: {
          color: '#d11010',
        },
      },
    ],
  },
];

export const ContractData: Contract[] = [
  {
    agreementId: '23155432',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 100,
  },
  {
    agreementId: '23155433',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 100,
  },
  {
    agreementId: '23155434',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 65,
  },
  {
    agreementId: '23155435',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 60,
  },
  {
    agreementId: '23155436',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 35,
  },
  {
    agreementId: '23155437',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 30,
  },
  {
    agreementId: '23155438',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 55,
  },
  {
    agreementId: '23155439',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 100,
  },
  {
    agreementId: '23155440',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 100,
  },
  {
    agreementId: '23155441',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 100,
  },
  {
    agreementId: '23155442',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 100,
  },
  {
    agreementId: '23155443',
    customerName: 'Rahul Desia',
    vehicleType: 'TWO',
    makeAndModel: 'Grevol Evaum',
    fleetSize: 45,
    city: 'Mumbai',
    monthlyLease: '\u20B9 4,000',
    leaseStartDate: '21/04/20',
    period: '36 months',
    ltv: '\u20B9 5,500',
    contractProgress: '3/36',
    trackRecord: 100,
  },
];

export const ServiceLogColumns: TableColumn<ServiceLogOutput>[] = [
  {
    name: 'Request ID',
    selector: (row) => row.vehicleStockMst.reg_no ?? row.vehicleID,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Timestamp',
    selector: (row) => resolveDateTime(row.createdAt),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Customer',
    selector: (row) => row.customerDetails?.contact_person! ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Raised By',
    selector: (row) => row.raisedBy,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'VIN',
    selector: (row) => row.vehicleID,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Request Type',
    selector: (row) => resolveRequestType(row.requestType),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'ServiceVendor',
    selector: (row) => row.serviceGarage?.center_name! ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Resolution Date',
    // selector: (row) =>{ resolveDateTime(row.resolutionDate) === null ? "-" :resolveDateTime(row.resolutionDate) },
    selector: (row) => (row?.resolutionDate != null ? resolveDateTime(row.resolutionDate) : '--'),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export const DueGarageColumns: TableColumn<DueForServiceOutput>[] = [
  {
    name: 'VIN',
    selector: (row) => row.vehicleStockMst.reg_no ?? row.vehicleID,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Customer',
    selector: (row) => row.customerDetails?.org_name! ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => <div style={{ textAlign: 'left' }}>{row.customerDetails?.org_name}</div>,
  },
  {
    name: 'Due Date',
    selector: (row) => resolveDateTime(row.scheduleDate),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Timestamp',
    selector: (row) => resolveDateTime(row.createdAt),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Status',
    selector: (row) => {
      return moment(row.scheduleDate).isAfter(moment()) ? resolvevehicleStatus(row.vehicleStatus) : 'Overdue';
    },
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  // {
  //   name: "Service",
  //   selector: (row) => row.serviceGarage?.center_name! ?? "--",
  //   sortable: false,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
  {
    name: 'Total Distance Travelled',
    selector: (row) =>
      row.vehicleStockMst?.calculatedDashboard?.totalOdometer
        ? `${parseInt(row.vehicleStockMst?.calculatedDashboard?.totalOdometer)}`
        : '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  // {
  //   name: "Total Operational Days",
  //   selector: (row) => "--",
  //   sortable: false,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
];
// export const DueGarageData: DueGarageSerive[] = [
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
//   {
//     VIN: "TC23940V",
//     Customer: "Rahul Jain",
//     DueDate: "04/12/22",
//     Status: "Due",
//     Service: "3232567",
//     TotalDistanceTravelled: "150 km",
//     TotalOperationalDays: "75",
//   },
// ];
export type ServiceRaised = {
  ServiceRequestID: string;
  Timestamp: string;
  Raisedby: string;
  VIN: string;
  RequestType: string;
  ServiceVendor: any;
  VehicleStatus: any;
  ResolutionTime: any;
};

export const ServiceRaisedColumns: TableColumn<ServiceRaisedOutput>[] = [
  // {
  //   name: "Service Request ID",
  //   selector: (row) => row.requestID,
  //   sortable: false,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },

  {
    name: 'VIN',
    selector: (row) => row.vehicleID,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Raised by',
    selector: (row) => row.raisedBy ?? '--',
    sortable: false,
    width: '9rem',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Timestamp',
    selector: (row) => resolveDateTime(row.createdAt),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },

  {
    name: 'Request type',
    selector: (row) => resolveRequestType(row.requestType)!,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Service Vendor',
    selector: (row) => resolveServiceVendor(row.serviceGarage?.center_name),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Status',
    selector: (row) => resolvevehicleStatus(row.vehicleStatus),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    // cell: (row) => (
    //   <RowDropDown
    //     defaultValue={{
    //       label: `${resolvevehicleStatus(row.vehicleStatus)}`,
    //       value: `${row.vehicleStatus}`,
    //     }}
    //     row={row}
    //     column={"vehicleStatus"}
    //     option={[
    //       {
    //         label: "Fault",
    //         value: "fault",
    //       },
    //       {
    //         label: "Down",
    //         value: "down",
    //       },
    //       {
    //         label: "In Service",
    //         value: "inService",
    //       },
    //       { label: "Service Completed", value: "serviceCompleted" },
    //     ]}
    //   />
    // ),
  },
  {
    name: 'Resolution Time',
    selector: (row) => moment(row.resolutionDate ?? row.scheduleDate).format('LLLL'),
    sortable: false,
    width: 'auto',
    compact: true,
    center: false,
    wrap: true,
  },
];

export const ServiceRaisedColumnsSuperAdmin: TableColumn<ServiceRaisedOutput>[] = [
  // {
  //   name: "Service Request ID",
  //   selector: (row) => row.requestID,
  //   sortable: false,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
  {
    name: 'VIN',
    selector: (row) => row.vehicleStockMst.reg_no ?? row.vehicleID,
    sortable: false,
    minWidth: '10.7rem',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Raised by',
    selector: (row) => row.raisedBy ?? '--',
    sortable: false,
    width: '9rem',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Timestamp',
    selector: (row) => resolveDateTime(row.createdAt),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Resolution Time',
    selector: (row) => row.resolutionDate ?? row.scheduleDate,
    sortable: false,
    width: 'auto',
    compact: true,
    center: false,
    wrap: true,
    cell: (row) => <CalenderSRAdmin row={row} />,
  },

  {
    name: 'Request type',
    selector: (row) => resolveRequestType(row.requestType)!,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Service Vendor',
    selector: (row) => row.serviceGarage?.center_name,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => {
      return (
        <RowDropDown
          row={row}
          column={'serviceVendor'}
          defaultValue={{
            label: `${resolveServiceVendor(row?.serviceGarage?.center_name) ?? ''}`,
            value: `${row?.serviceGarage?.center_name ?? ''}`,
          }}
        />
      );
    },
  },
  {
    name: 'Vehicle Status',
    selector: (row) => row.vehicleStatus,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => {
      return (
        <RowDropDown
          // defaultValue={{
          //   label: `${resolvevehicleStatus(row.vehicleStatus)}`,
          //   value: `${row.vehicleStatus}`,
          // }}
          row={row}
          column={'vehicleStatus'}
          option={[
            {
              label: 'Fault',
              value: 'fault',
            },
            {
              label: 'Down',
              value: 'down',
            },
            {
              label: 'In Service',
              value: 'inService',
            },
            { label: 'Service Completed', value: 'serviceCompleted' },
          ]}
        />
      );
    },
  },
];

export const ServiceRaisedData: ServiceRaised[] = [
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
  {
    ServiceRequestID: 'TC23940V',
    Timestamp: '4:30 - 02/12/21',
    Raisedby: 'Rahul Jain (Customer)',
    VIN: ' 2324521',
    RequestType: 'Preventive',
    ServiceVendor: 'abcd',
    VehicleStatus: 'abcd',
    ResolutionTime: 'abcd',
  },
];

export type InsuranceRenewal = {
  // insurancePolityNumber: number;
  policy_no: number;
  insurer: string;
  validity: string;
  premium: string;
  coverage: string;
  id?: number;
};

export type FleetCustomerType = {
  CustomerID: string;
  CustomerName: string;
  FleetWheelers: number;
  FleetLCVs: number;
  MonthlyRevenue: string;
  PendingRequests: string;
};
export type CustomerDetailsOutput = RouterOutput['customer']['customerDetailListing']['data'][0];
export const FleetCustomerColumns: TableColumn<CustomerDetailsOutput>[] = [
  {
    name: 'Customer ID',
    selector: (row: any) => row.customer_code ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'customer_code',
  },
  {
    name: 'Customer Type',
    selector: (row: any) => (row.parent_customer_id ? 'Child' : 'Parent'),
    cell: (row: any) => {
      const isChild = row.parent_customer_id;
      return (
        <span
          style={{
            display: 'inline-block',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: '500',
            backgroundColor: isChild ? '#d4edda' : '#f8d7da',
            color: isChild ? '#155724' : '#721c24',
            border: `1px solid ${isChild ? '#c3e6cb' : '#f5c6cb'}`,
            textAlign: 'center',
            minWidth: '60px',
          }}
        >
          {isChild ? 'Child' : 'Parent'}
        </span>
      );
    },
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'parent_customer_id',
  },
  {
    name: 'Organization',
    selector: (row: any) => row.org_name ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'org_name',
  },
  {
    name: 'Child Organization',
    selector: (row: any) => row.parent_customer?.org_name ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    sortField: 'parent_customer.org_name',
  },
  // {
  //   name: "Profile Status",
  //   selector: (row) =>
  //     (row.cin_details as any)?.refId &&
  //     (row.cin_details as any)?.reports?.excelUrl &&
  //     (row.gst_details as any)?.refId &&
  //     (row.gst_details as any)?.reports?.excelUrl &&
  //     (row.itr_details as any)?.refId &&
  //     (row.itr_details as any)?.reports?.excelUrl
  //       ? "Complete"
  //       : (row.cin_details as any)?.refId &&
  //         (row.gst_details as any)?.refId &&
  //         (row.itr_details as any)?.refId
  //       ? "Verification Pending"
  //       : "Incomplete",
  //   sortable: false,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  //   conditionalCellStyles: [
  //     {
  //       when: (row) =>
  //         (row.cin_details as any)?.refId &&
  //         (row.cin_details as any)?.reports?.excelUrl &&
  //         (row.gst_details as any)?.refId &&
  //         (row.gst_details as any)?.reports?.excelUrl &&
  //         (row.itr_details as any)?.refId &&
  //         (row.itr_details as any)?.reports?.excelUrl
  //           ? true
  //           : false,
  //       style: {
  //         // backgroundColor: "rgba(63, 195, 128, 0.9)",
  //         color: "#0b7a3a",
  //       },
  //     },
  //     {
  //       when: (row) =>
  //         !(
  //           (row.cin_details as any)?.refId &&
  //           (row.cin_details as any)?.reports?.excelUrl &&
  //           (row.gst_details as any)?.refId &&
  //           (row.gst_details as any)?.reports?.excelUrl &&
  //           (row.itr_details as any)?.refId &&
  //           (row.itr_details as any)?.reports?.excelUrl
  //         ),
  //       style: {
  //         // backgroundColor: "rgba(63, 195, 128, 0.9)",
  //         color: "#fd6825",
  //       },
  //     },
  //     {
  //       when: (row) =>
  //         !(
  //           (row.cin_details as any)?.refId &&
  //           (row.gst_details as any)?.refId &&
  //           (row.itr_details as any)?.refId
  //         ),
  //       style: {
  //         // backgroundColor: "rgba(63, 195, 128, 0.9)",
  //         color: "#d11010",
  //       },
  //     },
  //   ],
  // },
  {
    name: '2W Fleet Size',
    selector: (row: any) =>
      row?.existing_fleet?.existing_2w_fleet_size && row?.existing_fleet?.existing_2w_fleet_size !== ''
        ? row?.existing_fleet?.existing_2w_fleet_size
        : '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: '3W Fleet Size',
    selector: (row: any) =>
      row?.existing_fleet?.existing_3w_fleet_size && row?.existing_fleet?.existing_3w_fleet_size !== ''
        ? row?.existing_fleet?.existing_3w_fleet_size
        : '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: '4W Fleet Size',
    selector: (row: any) =>
      row?.existing_fleet?.existing_4w_fleet_size && row?.existing_fleet?.existing_4w_fleet_size !== ''
        ? row?.existing_fleet?.existing_4w_fleet_size
        : '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  // {
  //   name: "Monthly Revenue",
  //   selector: (row) => "--",
  //   sortable: false,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
  // {
  //   name: "Pending Requests",
  //   selector: (row) => "--",
  //   sortable: false,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
];
export const FleetCustomerData: FleetCustomerType[] = [
  {
    CustomerID: '721895CME',
    CustomerName: 'Rahul Jain',
    FleetWheelers: 23,
    FleetLCVs: 28,
    MonthlyRevenue: '₹ 55,000',
    PendingRequests: 'None',
  },
  {
    CustomerID: '721895CME',
    CustomerName: 'Rahul Jain',
    FleetWheelers: 23,
    FleetLCVs: 28,
    MonthlyRevenue: '₹ 55,000',
    PendingRequests: 'None',
  },
  {
    CustomerID: '721895CME',
    CustomerName: 'Rahul Jain',
    FleetWheelers: 23,
    FleetLCVs: 28,
    MonthlyRevenue: '₹ 55,000',
    PendingRequests: 'None',
  },
  {
    CustomerID: '721895CME',
    CustomerName: 'Rahul Jain',
    FleetWheelers: 23,
    FleetLCVs: 28,
    MonthlyRevenue: '₹ 55,000',
    PendingRequests: 'None',
  },
  {
    CustomerID: '721895CME',
    CustomerName: 'Rahul Jain',
    FleetWheelers: 23,
    FleetLCVs: 28,
    MonthlyRevenue: '₹ 55,000',
    PendingRequests: 'None',
  },
  {
    CustomerID: '721895CME',
    CustomerName: 'Rahul Jain',
    FleetWheelers: 23,
    FleetLCVs: 28,
    MonthlyRevenue: '₹ 55,000',
    PendingRequests: 'None',
  },
  {
    CustomerID: '721895CME',
    CustomerName: 'Rahul Jain',
    FleetWheelers: 23,
    FleetLCVs: 28,
    MonthlyRevenue: '₹ 55,000',
    PendingRequests: 'None',
  },
  {
    CustomerID: '721895CME',
    CustomerName: 'Rahul Jain',
    FleetWheelers: 23,
    FleetLCVs: 28,
    MonthlyRevenue: '₹ 55,000',
    PendingRequests: 'None',
  },
];
export const insuranceRenewalColumns: TableColumn<InsuranceRenewal>[] = [
  {
    name: 'Insurance Policy Number',
    selector: (row) => row.policy_no,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Insurer',
    selector: (row) => row.insurer,
    sortable: false,
    width: '40%',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Renewal Date',
    selector: (row) => moment(row.validity).format('ll'),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Premium',
    selector: (row) => row.premium,
    sortable: false,
    width: '10%',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Coverage',
    selector: (row) => row.coverage,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export const InsuranceRenewalData: InsuranceRenewal[] = [
  {
    policy_no: 243095932,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095933,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095934,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095935,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095936,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095937,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095938,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095939,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095940,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095941,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095942,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
  {
    policy_no: 243095943,
    insurer: 'TATA AIG',
    validity: '31/11/22',
    premium: '\u20B9 8,500',
    coverage: 'Text Type',
  },
];
export type InsuranceClaimType = {
  address: string;
  city: string;
  reg_no: string;
  chassis_no: string;
  manufacturer_name: string;
  model_name: string;
  incident: string;
  timestamp: string;
  status: string;
  days_lapsed: number;
  claim_type: string;
  id: number;
  ins_claim_id: string;
  latitude: number;
  longitude: number;
  policy_no: string;
  settled_amount: string;
  vehicle_id: string;
};

const colorFactory = {
  New: '#CBEFBF',
  Pending: '#F2BE22',
  'Sent to IP': '#F7E1AE',
  Rejected: '#FF0060',
  Closed: '#F2F2F2',
  Claimed: '#D0F5BE',
};

export const InsuranceClaimsColumns: TableColumn<InsuranceClaimType>[] = [
  {
    name: 'Claim Id',
    selector: (row) => row.ins_claim_id,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Customer Location',
    selector: (row) => row.address,
    sortable: false,
    width: '20%',
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => <div className="text-left w-100">{row?.address ?? '--'}</div>,
  },
  {
    name: 'Policy No.',
    selector: (row) => row.policy_no,
    sortable: false,
    width: '10%',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'VRN',
    selector: (row) => row.reg_no,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'OEM',
    selector: (row) => row.manufacturer_name,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Model',
    selector: (row) => row.model_name,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Claim Type',
    selector: (row) => row.claim_type,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Incident date',
    selector: (row) => row.timestamp,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => moment(row.timestamp).format('MMM DD YYYY h:mm A'),
  },
  {
    name: 'Status',
    selector: (row) => row.status,
    sortable: false,
    width: '5%',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => (
      <button
        style={{
          background: colorFactory[row.status as keyof typeof colorFactory] ?? colorFactory.Closed,
          borderRadius: '2rem',
          color: '#555459',
          // padding: "0.5rem 1.5rem",
          padding: '0.1rem 0.2rem',
          border: 'none',
        }}
      >
        {row.status}
      </button>
    ),
  },
  {
    name: 'Days Lapsed',
    selector: (row) => row.days_lapsed,
    sortable: false,
    width: '8%',
    compact: true,
    center: true,
    wrap: true,
  },
];

export type Customer = {
  cust_id: number;
  org_name: string;
  contact_person?: string;
  designation?: string;
  email: string;
  phone_no: string;
  type_of_business: string;
  two_wheeler_fleet_size: string;
  lcv_fleetSize: string;
  isApproved: 0 | 1 | 2;
  created_date: string;
  modified_date: string;
  existing_fleet: any;
  top_customers: any;
  type_of_entity?: string;
  CIN?: string;
  GSTIN?: string;
  ITR?: string;
};

export const ApproveFunction = (
  row: CustomerDetails,
  val: 'approve' | 'reject',
  cb: () => void = () => {},
) => {
  post('/api/customer/approveCustomer', {
    email: row.email,
    action: val,
  })
    .then((response) => {
      cb();
    })
    .catch((error) => {});
};

export type CustomerListingOutput = RouterOutput['customer']['customerListing']['data'][0];
export const CustomerColumns: TableColumn<CustomerListingOutput>[] = [
  {
    name: 'email',
    selector: (row) => row.email,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Phone Number',
    selector: (row) => row.phone_no ?? '-',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Type of Customer',
    selector: (row) => row.type_of_customer ?? '-',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Existing Two Wheeler Fleet Size',
    selector: (row) => row.two_wheeler_fleet_size ?? '-',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Existing LCV  Fleet Size',
    selector: (row) => row.lcv_fleetSize ?? '-',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];
// export const CustomerData: Customer[] = [
//   {
//     cust_id: 4,
//     org_name: "abc pvt ltd",
//     email: "altmob@mailinator.com",
//     phone_no: "+912345678921",
//     type_of_business: "Third Party Logistics",
//     two_wheeler_fleet_size: "<200",
//     lcv_fleetSize: "<10",
//     isApproved: 0,
//     created_date: "2022-10-31T11:48:48.000Z",
//     modified_date: "2022-10-31T11:50:23.000Z",
//     existing_fleet: null,
//     top_customers: null,
//   },
//   {
//     cust_id: 5,
//     org_name: "abc pvt ltd",
//     email: "altmob@mailinator.com",
//     phone_no: "+912345678921",
//     type_of_business: "Third Party Logistics",
//     two_wheeler_fleet_size: "<100",
//     lcv_fleetSize: "<10",
//     isApproved: 0,
//     created_date: "2022-10-31T11:48:48.000Z",
//     modified_date: "2022-10-31T11:50:23.000Z",
//     existing_fleet: null,
//     top_customers: null,
//   },
//   {
//     cust_id: 6,
//     org_name: "abc pvt ltd",
//     email: "altmob@mailinator.com",
//     phone_no: "+912345678921",
//     type_of_business: "Third Party Logistics",
//     two_wheeler_fleet_size: "<300",
//     lcv_fleetSize: "<10",
//     isApproved: 0,
//     created_date: "2022-10-31T11:48:48.000Z",
//     modified_date: "2022-10-31T11:50:23.000Z",
//     existing_fleet: null,
//     top_customers: null,
//   },
//   {
//     cust_id: 7,
//     org_name: "abc pvt ltd",
//     email: "altmob@mailinator.com",
//     phone_no: "+912345678921",
//     type_of_business: "Third Party Logistics",
//     two_wheeler_fleet_size: "<400",
//     lcv_fleetSize: "<10",
//     isApproved: 0,
//     created_date: "2022-10-31T11:48:48.000Z",
//     modified_date: "2022-10-31T11:50:23.000Z",
//     existing_fleet: null,
//     top_customers: null,
//   },
// ];
export type FinanceOP = {
  invoice: string;
  date: string;
  dueDate: string;
  amount: number;
  balanceDue: number;
  status: string;
  downloadPolicy: string;
};

export const FinanceOPColumns: TableColumn<FinanceOP>[] = [
  {
    name: 'Invoice #',
    selector: (row) => row.invoice,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Date',
    selector: (row) => row.date,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Due Date',
    selector: (row) => row.dueDate,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Amount',
    selector: (row) => row.amount,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Balance Due',
    selector: (row) => row.balanceDue,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Status',
    selector: (row) => row.status,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Download',
    selector: (row) => row.downloadPolicy,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => (
      <StyledButton
        className={`primary-btn no-outline font-med-500-14-17`}
        title={'Download'}
        leftIcon={<RiDownloadLine style={{ width: 16, height: 16, marginRight: '0.5rem' }} />}
        disabled={!row.downloadPolicy}
      />
    ),
  },
];

export const FinanceOPData: FinanceOP[] = [
  {
    invoice: '243095932',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095933',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095934',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095935',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: '',
  },
  {
    invoice: '243095936',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095937',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: '',
  },
  {
    invoice: '243095938',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: '',
  },
  {
    invoice: '243095939',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095940',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095941',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095942',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095943',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095944',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095945',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: 'abcd',
  },
  {
    invoice: '243095946',
    date: '31/11/22',
    dueDate: '31/11/22',
    amount: 55000,
    balanceDue: 4000,
    status: 'Text Type',
    downloadPolicy: '',
  },
];

export type ServiceRequest = {
  serviceRequestId: string;
  timestamp: string;
  vin: string;
  requestType: string;
  serviceVendor: string;
  vehicleStatus: string;
  resolutionTime: string;
  paymentStatus: string;
  amount: string;
  report: string;
};

export const ServiceRequestCol: TableColumn<ServiceRequestOutput>[] = [
  // {
  //   name: "Service Request ID",
  //   selector: (row) => row.requestID,
  //   sortable: false,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
  {
    name: 'VIN',
    selector: (row) => row.vehicleStockMst.reg_no ?? row.vehicleID,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Raised At',
    selector: (row) => resolveDateTime(row.createdAt),
    sortable: false,
    width: '11rem',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Request type',
    selector: (row) => resolveRequestType(row.requestType)!,
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Service Vendor',
    selector: (row) => row.serviceGarage?.center_name,
    sortable: false,
    // width: "auto",
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Status',
    selector: (row) => {
      return resolvevehicleStatus(row.vehicleStatus) === 'Service Completed'
        ? 'Completed'
        : resolvevehicleStatus(row.vehicleStatus)!;
    },
    sortable: false,
    // width: "auto",
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Resolution Time',
    selector: (row) => resolveDateTime(row.resolutionDate ?? row.scheduleDate),
    sortable: false,
    width: '11rem',
    compact: true,
    center: true,
    wrap: true,
  },

  {
    name: 'Payment Status',
    selector: (row) => {
      return row.paymentStatus.charAt(0).toUpperCase() + row.paymentStatus.slice(1);
    },
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },

  {
    name: 'Amount',
    selector: (row) => row.amount / 100,
    sortable: false,
    // width: "auto",
    compact: true,
    center: true,
    wrap: true,
  },
  // {
  //   name: "Report",
  //   selector: (row) => row.report!,
  //   sortable: false,
  //   width: "10rem",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  //   cell: (row) => (
  //     <StyledButton
  //       className={`primary-btn no-outline font-med-500-14-17`}
  //       title={"Download"}
  //       leftIcon={
  //         <RiDownloadLine
  //           style={{ width: 16, height: 16, marginRight: "0.5rem" }}
  //         />
  //       }
  //       disabled={!row.report}
  //     />
  //   ),
  // },
];

export const ServiceRequestData: ServiceRequest[] = [
  {
    serviceRequestId: 'TV23940V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: '',
  },
  {
    serviceRequestId: 'TV23941V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Down',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: '',
  },
  {
    serviceRequestId: 'TV23942V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'In Service',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: '',
  },
  {
    serviceRequestId: 'TV23943V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Service Completed',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: 'abcd',
  },
  {
    serviceRequestId: 'TV23944V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: 'abcd',
  },
  {
    serviceRequestId: 'TV23945V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: 'abcd',
  },
  {
    serviceRequestId: 'TV23946V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: 'abcd',
  },
  {
    serviceRequestId: 'TV23947V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: 'abcd',
  },
  {
    serviceRequestId: 'TV23948V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: '',
  },
  {
    serviceRequestId: 'TV23949V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: 'abcd',
  },
  {
    serviceRequestId: 'TV23950V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: 'abcd',
  },
  {
    serviceRequestId: 'TV23951V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: '',
  },
  {
    serviceRequestId: 'TV23952V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: '',
  },
  {
    serviceRequestId: 'TV23953V',
    timestamp: '4:30 - 02/12/21',
    vin: '2324521',
    requestType: 'Preventive',
    serviceVendor: 'Update Garage',
    vehicleStatus: 'Fault',
    resolutionTime: '4pm - 04/10/22',
    paymentStatus: 'Paid',
    amount: ' \u20b9 4,000',
    report: '',
  },
];

export type UploadVehicleDatabaseType = {
  code: string;
  expected: string;
  message: string;
  path: [string, number, string];
  received: string;
};

export const UploadVehicleCols: TableColumn<UploadVehicleDatabaseType>[] = [
  {
    name: 'Error',
    selector: (row) => row.message,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Row',
    selector: (row) => row.path[1] + 1,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Column',
    selector: (row) => row.path[2],
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  // {
  //   name: "Current Value",
  //   selector: (row) => row.value,
  //   sortable: true,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
  // {
  //   name: "Reason",
  //   selector: (row) => row.reason ?? "-",
  //   sortable: true,
  //   width: "auto",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  // },
];

export const LeasePlansColumns: TableColumn<LeasePlanType>[] = [
  {
    name: 'Lease Plan Id',
    selector: (row) => row.lease_plan_id,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'City',
    selector: (row) => row.city,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Tenure(Months)',
    selector: (row) => row.tenure,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Lease Rental(Monthly)',
    selector: (row) => row.lease_rental,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Security Deposit',
    selector: (row) => row.security_deposit,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Processing Fees',
    selector: (row) => row.processing_fees,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Action',
    selector: (row) => row.lease_plan_id,
    cell(row, rowIndex, column, id) {
      return <StyledButton title="Delete" />;
    },
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export const DriverInfoColumns: TableColumn<DriverInfotype>[] = [
  {
    name: 'Name',
    selector: (row: any) => row.name ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    cell: (row) => (
      <div className={`flex-center dotbefore ${row?.model_name == null ? 'blue-dot' : 'dot'}`}>
        {row?.name}
      </div>
    ),
  },
  {
    name: 'Mobile No.',
    selector: (row: any) => row.phoneNo ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Name',
    selector: (row: any) =>
      row.model_name == null ? 'Not Assigned' : `${row.manufacturer_name ?? ''} ${row.model_name ?? ''}`,
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    conditionalCellStyles: [
      {
        when: (row) => row.model_name == null,
        style: {
          color: '#B0B0B0',
        },
      },
      {
        when: (row) => row.model_name != null,
        style: {
          color: '#555459',
        },
      },
    ],
  },
  {
    name: 'Vehicle No.',
    selector: (row: any) => (row.model_name == null ? 'Not Assigned' : row.reg_no),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    conditionalCellStyles: [
      {
        when: (row) => row.model_name == null,
        style: {
          color: '#B0B0B0',
        },
      },
      {
        when: (row) => row.model_name != null,
        style: {
          color: '#555459',
        },
      },
    ],
  },
  {
    name: 'Category',
    selector: (row: any) => (row.model_name == null ? 'Not Assigned' : row.category),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    conditionalCellStyles: [
      {
        when: (row) => row.model_name == null,
        style: {
          color: '#B0B0B0',
        },
      },
      {
        when: (row) => row.model_name != null,
        style: {
          color: '#555459',
        },
      },
    ],
  },
  {
    name: 'Customer Name',
    selector: (row: any) => row?.customer_name ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: `Vehicle Audit(${currentMonth})`,
    selector: (row) => (row.model_name == null ? 'N.A' : row.vehicleAudits.length ? 'Submitted' : 'Pending'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
    conditionalCellStyles: [
      {
        when: (row) => row.model_name == null,
        style: {
          color: '#B0B0B0',
        },
      },
      {
        when: (row) => row.vehicleAudits?.length > 0,
        style: {
          color: '#1EAC5A',
        },
      },
      {
        when: (row) => row.vehicleAudits?.length === 0 && row.model_name != null,
        style: {
          color: '#FD6825',
        },
      },
    ],
  },
  // {
  //   width: "50px",
  //   compact: true,
  //   center: true,
  //   wrap: true,
  //   cell: (row) => (
  //     <svg xmlns="http://www.w3.org/2000/svg" width="4" height="18" viewBox="0 0 4 18" fill="none">
  //       <path d="M2 0C0.9 0 0 0.9 0 2C0 3.1 0.9 4 2 4C3.1 4 4 3.1 4 2C4 0.9 3.1 0 2 0ZM2 14C0.9 14 0 14.9 0 16C0 17.1 0.9 18 2 18C3.1 18 4 17.1 4 16C4 14.9 3.1 14 2 14ZM2 7C0.9 7 0 7.9 0 9C0 10.1 0.9 11 2 11C3.1 11 4 10.1 4 9C4 7.9 3.1 7 2 7Z" fill="black" />
  //     </svg>
  //   ),
  // },
];

export type CriticalIssuesColumnsType = {
  parameters?: string;
  condition?: string;
  comment?: string;
  date?: string;
  raised_by?: string;
  photos?: string;
};
function capitalizeText(text: string) {
  const words = text?.split(' ');
  const capitalizedWords = words?.map(
    (word: any) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
  );
  const capitalizedText = capitalizedWords.join(' ');
  return capitalizedText;
}
export const CriticalIssuesColumns: TableColumn<CriticalIssuesColumnsType>[] = [
  {
    name: 'Parameters',
    selector: (row) => (row.parameters ? capitalizeText(row.parameters.replace(/_/g, ' ')) : '--'),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Condition',
    selector: (row) => row?.condition ?? '--',
    cell: (row) => (
      <div style={{ color: 'red' }}>
        {Array.isArray(row?.condition) ? (
          <div className="double_row">
            {row?.condition.map((item, index) => {
              return (
                <div key={index}>{item === 'fail' ? <img src={TumbDown} alt="thumb-down" /> : item}</div>
              );
            })}
          </div>
        ) : (
          <div>{row?.condition === 'fail' ? <img src={TumbDown} alt="thumb-down" /> : row?.condition}</div>
        )}
      </div>
    ),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Comments',
    selector: (row) => row?.comment ?? '--',
    cell: (row) => (
      <div>
        {Array.isArray(row?.comment) ? (
          <div className="double_row">
            {row?.comment.map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>
        ) : (
          <div>{row?.comment}</div>
        )}
      </div>
    ),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Date',
    selector: (row) => row.date ?? '--',
    cell: (row) => (
      <div>
        {Array.isArray(row?.date) ? (
          <div className="double_row">
            {row?.date.map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>
        ) : (
          <div>{row?.date}</div>
        )}
      </div>
    ),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Raised By',
    selector: (row) => row?.raised_by ?? '--',
    cell: (row) => (
      <div>
        {Array.isArray(row?.raised_by) ? (
          <div className="double_row">
            {row?.raised_by.map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>
        ) : (
          <div>{row?.raised_by}</div>
        )}
      </div>
    ),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Photos',
    selector: (row) => row?.photos ?? '--',
    cell: (row) => (
      <div>
        {/* {Array.isArray(row?.photos) ? (
          <div>
            {row?.photos.map((item, index) => (
              <ResolvedIssueViewGalleImage
                data={item}
                rowTitle={row?.parameters}
              />
            ))}
          </div>
        ) : ( */}
        {/* <ResolvedIssueViewGalleImage
          data={row?.photos}
          rowTitle={row?.parameters}
        /> */}
        {/* )} */}
        {/* <p>{row?.comment instanceof Array ? parse(row?.comment.join('<br/>')) : row?.comment}</p> */}
      </div>
    ),
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export type AuditColumnsType = {
  customer_id: number | null;
  vehicle_id: string;
  vehicle_category?: string;
  city?: string | undefined;
  reg_no: string | undefined;
  make_and_model?: string | undefined;
  audit_date?: any;
  open_issues?: string | undefined;
  critical_issue?: string | undefined;
  average_time?: string | null;
};

export const AuditColumns: TableColumn<AuditColumnsType>[] = [
  {
    name: 'Customer ID',
    selector: (row) => row.customer_id ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'VIN',
    selector: (row) => row.vehicle_id ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Category',
    selector: (row) => row.vehicle_category ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'City',
    selector: (row) => row.city ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Make & Model',
    selector: (row) => row.make_and_model ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Audit Date',
    selector: (row) => (row.audit_date === null ? '--' : moment(row.audit_date).format('YYYY-MM-DD')),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Open Issues',
    selector: (row) => row.open_issues ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Critical Issues',
    selector: (row) => row.critical_issue ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Avg. time per audit',
    selector: (row) => row.average_time ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export type ResolvedIssueColumnsType = {
  parameters?: string;
  condition?: string;
  comments?: string;
  issue_raised_on?: string;
  resolved_on?: string;
  raised_by?: string;
  photos?: string;
};

export const ResolvedIssueColumns: TableColumn<ResolvedIssueColumnsType>[] = [
  {
    name: 'Parameter',
    selector: (row) => row.parameters ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Condition',
    selector: (row) => row.condition ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Comments',
    selector: (row) => row.comments ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Issue raised on',
    selector: (row) => row.issue_raised_on ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Resolved on',
    selector: (row) => row.resolved_on ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Raised by',
    selector: (row) => row.raised_by ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export type PhysicalAuditColumnsType = {
  parameter: number | null;
  photos?: string;
};

export const PhysicalAuditColumns: TableColumn<PhysicalAuditColumnsType>[] = [
  {
    name: 'Parameter',
    selector: (row) => row.parameter ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export type AuditCompleteColumnsType = {
  customer_id: number | null;
  vehicle_id: string;
  vehicle_category?: string;
  city?: string | undefined;
  make_and_model?: string | undefined;
  audit_date?: any;
  open_issues?: string | undefined;
  critical_issue?: string | undefined;
  average_time?: string | null;
};

export const AuditCompleteColumns: TableColumn<AuditCompleteColumnsType>[] = [
  {
    name: 'Customer ID',
    selector: (row) => row.customer_id ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'VIN',
    selector: (row) => row.vehicle_id ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Vehicle Category',
    selector: (row) => row.vehicle_category ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'City',
    selector: (row) => row.city ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Make & Model',
    selector: (row) => row.make_and_model ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Audit Date',
    selector: (row) => (row.audit_date === null ? '--' : moment(row.audit_date).format('YYYY-MM-DD')),
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Open Issues',
    selector: (row) => row.open_issues ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Critical Issues',
    selector: (row) => row.critical_issue ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
  {
    name: 'Avg. time per audit',
    selector: (row) => row.average_time ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    wrap: true,
  },
];

export type ServiceDueNewType = {
  reg_no: string | null;
  requestID: string | null;
  vehicleID: string;
  city?: string | undefined;
  make_and_model?: string | undefined;
  customer?: string;
  paymentStatus?: string | undefined;
  requestType?: string | undefined;
  vehicleStatus?: string | null;
  scheduleDate?: any;
  days_pending?: string | null;
  totalOdometer?: string | null;
  vehicleStockMst?: any;
};

export type ServiceLogNewType = {
  createdAt: string | null;
  vehicleID: string;
  city?: string | undefined;
  make_and_model?: string | undefined;
  requestID?: string;
  totalOdometer?: string | undefined;
  serviceStatus?: string | undefined;
  vehicleStatus?: string | null;
  requestType?: string | null;
  serviceRequestTags?: string | null;
  resolutionDate?: any;
  vehicleStockMst?: any;
  batteryHealthCondition?: any;
};

export type ServiceDueDetailNewType = {
  scheduleDate: string | null;
  totalOdometer: string;
  Downtime?: string | undefined;
  requestType?: string | undefined;
  paymentStatus?: string;
  amount?: string | undefined;
  oemServiceId?: string | undefined;
  resolutionDate?: string | null;
  vehicleStockMst?: any;
  vehicleID?: any;
};

export const ServiceDueDetailNewColumns: TableColumn<ServiceDueDetailNewType>[] = [
  {
    name: 'Last service date',
    selector: (row) => row.scheduleDate ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    sortField: 'Lastservicedate',
    center: true,
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {moment(row.scheduleDate).format('DD/MM/YYYY ') ?? '--'}
      </div>
    ),
  },
  {
    name: 'Odometer reading',
    selector: (row) => row.totalOdometer ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'totalOdometer',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.totalOdometer !== null && row.totalOdometer !== undefined ? `${row?.totalOdometer} km` : '--'}
      </div>
    ),
  },
  {
    name: 'Service type',
    selector: (row) => row.requestType ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    sortField: 'requestType',
    center: true,
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.requestType !== null && row.requestType !== undefined ? TRANSLATE[row.requestType] : '--'}
      </div>
    ),
  },
  {
    name: 'Payment Status',
    selector: (row) => row.paymentStatus ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'paymentStatus',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.paymentStatus !== null && row.paymentStatus !== undefined ? TRANSLATE[row.paymentStatus] : '--'}
      </div>
    ),
  },
  {
    name: 'Amount',
    selector: (row) => row.amount ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'amount',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {`${row.amount} ` ?? '--'}
      </div>
    ),
  },
  {
    name: 'OEM Service Id',
    selector: (row) => row.oemServiceId ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    sortField: 'oemServiceId',
    center: true,
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.oemServiceId ? `${row.oemServiceId}` : '--'}
      </div>
    ),
  },
  {
    name: 'Resolved Date',
    selector: (row) => row.resolutionDate ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'resolutionDate',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.resolutionDate !== null ? moment(row.resolutionDate).format('DD/MM/YYYY') : '--'}
      </div>
    ),
  },
];

export type ServiceLogDetailNewType = {
  quantity: string | null;
  rate: string;
  unit?: string | undefined;
  total?: string | undefined;
  discount?: string;
  cgstPrice?: string | undefined;
  sgstPrice?: string | undefined;
  igstPrice?: string | null;
  isReplaced?: any;
  details?: any;
  altCatalogue?: any;
  value?: any;
  serviceType?: any;
};

export const ServiceLogDetailNewColumns: TableColumn<ServiceLogDetailNewType>[] = [
  {
    name: 'Service Name',
    selector: (row) => row?.altCatalogue?.value ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'altCatalogue.value',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.altCatalogue?.value ?? '--'}
      </div>
    ),
  },
  {
    name: 'Service Type',
    selector: (row) => row?.altCatalogue?.serviceType ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'altCatalogue.serviceType',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.altCatalogue?.serviceType ?? '--'}
      </div>
    ),
  },
  {
    name: 'Quantity',
    selector: (row) => row.quantity ?? '--',
    sortable: true,
    width: 'auto',
    compact: true,
    sortField: 'quantity',
    center: true,
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.quantity ?? '--'}
      </div>
    ),
  },
  {
    name: 'Rate',
    selector: (row) => row.rate ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'rate',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.rate !== null && row.rate !== undefined ? `${row?.rate} ` : '--'}
      </div>
    ),
  },
  {
    name: 'Unit',
    selector: (row) => row.unit ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    sortField: 'unit',
    center: true,
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.unit ?? '--'}
      </div>
    ),
  },
  {
    name: 'Total',
    selector: (row) => row.total ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    sortField: 'total',
    center: true,
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.total ?? '--'}
      </div>
    ),
  },
  {
    name: 'Discount',
    selector: (row) => row.discount ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'discount',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.discount ?? '--'}
      </div>
    ),
  },
  {
    name: 'CGST Price',
    selector: (row) => row.cgstPrice ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'cgstPrice',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {`${row.cgstPrice} ` ?? '--'}
      </div>
    ),
  },
  {
    name: 'SGST Price',
    selector: (row) => row.sgstPrice ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    sortField: 'sgstPrice',
    center: true,
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.sgstPrice ?? '--'}
      </div>
    ),
  },
  {
    name: 'IGST Price',
    selector: (row) => row.igstPrice ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'igstPrice',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.igstPrice ?? '--'}
      </div>
    ),
  },
  {
    name: 'Is Replaced',
    selector: (row) => row.isReplaced ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'isReplaced',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.isReplaced === false ? 'False' : row.isReplaced === true ? 'True' : '--'}
      </div>
    ),
  },
  {
    name: 'Details',
    selector: (row) => row.details ?? '--',
    sortable: false,
    width: 'auto',
    compact: true,
    center: true,
    sortField: 'details',
    wrap: true,
    cell: (row) => (
      <div className=" w-100" style={{ padding: '0px 0.2rem' }}>
        {row.details === '' ? '--' : row.details}
      </div>
    ),
  },
];

// Add this utility function at the top (or export it for reuse)
export const getImmobilizationStatusText = (
  status: string | number | undefined,
  statusBy: string | null | undefined,
  userRoles?: string[],
): string => {
  // If status is a number (legacy), fallback to old logic
  if (typeof status === 'number') {
    if (!status) return 'Running';
    if (statusBy === 'bms') return 'Immobilized via Battery';
    if (statusBy === 'throttle') return `Immobiliz${status === 4 ? 'ing' : 'ed'} via Motor`;
    const statusMap: Record<number, string> = {
      0: 'Running',
      1: 'Immobilized',
      2: 'Not Available',
      3: 'Pending',
      4: userRoles?.includes('SuperAdmin') ? 'Pending' : 'Pending',
    };
    return statusMap[status] || 'Running';
  }
  // New string-based mapping
  if (!status || status === 'MOBILIZED') return 'Running';
  if (status === 'NOT_AVAILABLE') return 'Not Available'; // <-- fix: check this before PENDING
  if (status === 'UNAVAILABLE') return 'Not Available'; // <-- fix: check this before PENDING
  if (status === 'IMMOBILIZED') return 'Immobilized';
  if (status === 'PENDING') return userRoles?.includes('SuperAdmin') ? 'Pending' : 'Pending';
  return status;
};
