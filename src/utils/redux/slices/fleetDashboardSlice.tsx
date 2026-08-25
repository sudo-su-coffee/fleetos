import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import moment from 'moment';

export interface FleetMetric {
  label: string;
  value: number;
}

export interface FleetDetails {
  totalFleet: FleetMetric;
  twoWheeler: FleetMetric;
  threeWheeler: FleetMetric;
  fourWheeler: FleetMetric;
  fleetPartners: FleetMetric;
  oemPartners: FleetMetric;
  driverPartners: FleetMetric;
  garage: FleetMetric;
  cities: FleetMetric;
  chargingPoints: FleetMetric;
}

export interface RRRRStats {
  vehicleDelivered: FleetMetric;
  markedForRecovery: FleetMetric;
  repossessed: FleetMetric;
  redeploymentReady: FleetMetric;
  redeployed: FleetMetric;
  scrapped: FleetMetric;
}

export interface TrendMetric {
  label: string;
  avgMetric: number;
  data: number[];
  dateLabels: string[];
  dayLabels: string[];
}

export interface Trends {
  iotConnectivity: TrendMetric;
  utilization: TrendMetric;
}

export interface FleetDashboardPayload {
  fleetDetails: FleetDetails;
  rrrr: RRRRStats;
  trends: Trends;
  generateAt?: string;
}

interface AlertBase {
  label: string;
}

interface ActiveResolvedAlert extends AlertBase {
  active?: number;
  resolved?: number;
}

interface DueOverdueAlert extends AlertBase {
  due?: number;
  overdue?: number;
  resolved?: number;
}

export interface AlertsPayload {
  vehiclesWithFault: ActiveResolvedAlert;
  highBatteryTemperature: ActiveResolvedAlert;
  cellImbalanceAlert: ActiveResolvedAlert;
  lowUtilization: ActiveResolvedAlert;
  lowCharge: ActiveResolvedAlert;
  vehicleOffline: ActiveResolvedAlert;
  deepDischarge: ActiveResolvedAlert;
  insuranceRenewal: DueOverdueAlert;
  rcDocumentExpiry: DueOverdueAlert;
  serviceDue: DueOverdueAlert;
}
interface IFilter {
  isGlobal: boolean;
  g_startDate?: string | null;
  g_endDate?: string | null;
  a_startDate?: string | null;
  a_endDate?: string | null;
  isCompleteAsset?: boolean
}

interface FleetDashboardState {
  details: FleetDashboardPayload | null;
  alerts: AlertsPayload | null;
  filter: IFilter;
  alertLoading: boolean;
}

const initialState: FleetDashboardState = {
  details: null,
  alerts: {
    vehiclesWithFault: { label: 'VEHICLE FAULTS', active: 0, resolved: 0 },
    highBatteryTemperature: { label: 'HIGH BATTERY TEMP.', active: 0, resolved: 0 },
    cellImbalanceAlert: { label: 'CELL IMBALANCE', active: 0, resolved: 0 },
    lowUtilization: { label: 'LOW UTILIZATION', active: 0, resolved: 0 },
    lowCharge: { label: 'LOW CHARGE', active: 0, resolved: 0 },
    vehicleOffline: { label: 'VEHICLE OFFLINE', active: 0, resolved: 0 },
    deepDischarge: { label: 'DEEP DISCHARGE', active: 0, resolved: 0 },
    insuranceRenewal: { label: 'INS. RENEWAL', due: 0, overdue: 0, resolved: 0 },
    rcDocumentExpiry: { label: 'RC RENEWAL', due: 0, overdue: 0, resolved: 0 },
    serviceDue: { label: 'SERVICE DUE', due: 0, overdue: 0, resolved: 0 },
  },
  filter: {
    isGlobal: true,
    g_startDate: moment().format('DD-MM-YYYY'),
    g_endDate: moment().format('DD-MM-YYYY'),
    a_startDate: moment().subtract(6, 'days').format('DD-MM-YYYY'),
    a_endDate: moment().format('DD-MM-YYYY'),
    isCompleteAsset: true
  },
  alertLoading: false,
};

const fleetDashboardSlice = createSlice({
  name: 'fleetDashboardSlice',
  initialState,
  reducers: {
    setFleetData: (state, action: PayloadAction<FleetDashboardPayload>) => {
      state.details = action.payload;
    },
    clearFleetData: (state) => {
      state.details = null;
    },
    setAlertData: (state, action: PayloadAction<AlertsPayload>) => {
      state.alerts = action.payload;
    },
    clearAlertData: (state) => {
      state.alerts = null;
    },
    setFilter: (state, action: PayloadAction<Partial<IFilter>>) => {

      state.filter = {
        ...state.filter,
        ...action.payload,
      };
    },
    setAlertLoading: (state, action: PayloadAction<boolean>) => {
      state.alertLoading = action.payload;
    },
  },
});

export const { setFleetData, clearFleetData, setAlertData, setFilter, setAlertLoading } =
  fleetDashboardSlice.actions;
export default fleetDashboardSlice.reducer;
