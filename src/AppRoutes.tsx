import { lazy } from 'react';

/*----------------------------CSS PROBLEMS - NO LAZY LOADING - SADLY :( --------------------------------- */
import DriverDetails from './pages/DCO/DriverDetails/DriverDetails';
import FleetCustomer from './pages/Fleet Management/FleetCustomer/FleetCustomer';
import InsuranceGroup from './pages/Insurance/InsuranceGroup';
import RaiseNewInsuranceClaim from './pages/Insurance/RaiseNewInsuranceClaim/RaiseNewInsuranceClaim';
import VehicleAlert from './pages/NewAlerts/VehicleAlert';
import ChallanDetails from './pages/Report/ChallanDetails/ChallanDetails';
import CustomerReports from './pages/Report/CustomerReports/CustomerReports';
import EditServiceDueDetail from './pages/Service/ServiceDue/ServiceDueDetail/EditServiceDueDetail/EditServiceDueDetail';
import ServiceDueDetail from './pages/Service/ServiceDue/ServiceDueDetail/ServiceDueDetail';
import EditServiceLogDetail from './pages/Service/ServiceLog/ServiceLogDetail/EditServiceLogDetail/EditServiceLogDetail';
import ServiceLogDetail from './pages/Service/ServiceLog/ServiceLogDetail/ServiceLogDetail';
/*------------------------------------------------------------- */

import LoginSignUpWrapper from './pages/LoginSignUpWrapper/LoginSignUpWrapper';
import { ALLOWED_RRR_EMAILS, isEmailMatching } from './utils/methods/methods';
// const VehicleConnectivityCheck = lazy(() => import('./pages/DeliveryChalan/vehicleConnectivityCheck'));
const BatteryMap = lazy(() => import('./pages/Fleet Management/BatteryMap/BatteryMap'));
const BatteryVehicles = lazy(() => import('./pages/Fleet Management/BatteryVehicle/BatteryVehicle'));
const Accessories = lazy(() => import('./pages/Accessories/Index'));
const AlertConfig = lazy(() => import('./pages/AlertConfig/AlertConfig'));
const EOLVehicle = lazy(() => import('./pages/DeliveryChalan/Scrap/Scrap'));
const Hubs = lazy(() => import('./pages/ManageHubs/Hubs'));
const MobilizationHistory = lazy(
  () => import('./pages/Fleet Management/VehicleDetails/mobilizationHistory/MobilizationHistory'),
);
const AssetAnalyticsDashboard = lazy(() => import('./pages/AssetAnalytics/AssetAnalyticsDashboard'));
const VehicleDetails = lazy(() => import('./pages/Fleet Management/VehicleDetails/VehicleDetails'));
const AdminPanel = lazy(() => import('./pages/AdminPanel/AdminPanel'));
const MemberDetail = lazy(() => import('./pages/AdminPanel/ManageMembers/MemberDetail/MemberDetail'));
const Alerts = lazy(() => import('./pages/Alerts/Alerts'));
const Audit = lazy(() => import('./pages/Audit/Audit'));
const Customer = lazy(() => import('./pages/Customer/Customer'));
const CustomerView = lazy(() => import('./pages/CustomerView/CustomerView'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const DriverInfo = lazy(() => import('./pages/DriverInfo/DriverInfo'));
const ChargingPoints = lazy(() => import('./pages/EcoSystems/ChargingPoints/ChargingPoints'));
const ServiceRequestForm = lazy(
  () => import('./pages/EcoSystems/ServiceSummary/ServiceRequest/ServiceRequestForm/ServiceRequestForm'),
);
const ServiceSummary = lazy(() => import('./pages/EcoSystems/ServiceSummary/ServiceSummary'));
const Finance = lazy(() => import('./pages/Finance/Finance'));
const AddFleet = lazy(() => import('./pages/Fleet Management/Add Fleet/AddFleet'));
const AddModal = lazy(() => import('./pages/Fleet Management/AddModal/AddModal'));
const EditModal = lazy(() => import('./pages/Fleet Management/AddModal/EditModal'));
const FleetContracts = lazy(() => import('./pages/Fleet Management/Contracts/FleetContracts'));
const FleetAnalytics = lazy(() => import('./pages/Fleet Management/FleetAnalytics/FleetAnalytics'));
const CustomerDetail = lazy(
  () => import('./pages/Fleet Management/FleetCustomer/CustomerDetail/CustomerDetail'),
);
const FleetVehiclesListing = lazy(() => import('./pages/Fleet Management/FleetListing/FleetVehiclesListing'));
const RCFitness = lazy(() => import('./pages/Fleet Management/RCFitness/RCFitness'));
const FleetMap = lazy(() => import('./pages/Fleet Management/FleetMap/FleetMap'));
const FleetRequestDetail = lazy(
  () => import('./pages/Fleet Management/FleetRequest/FleetRequestDetail/FleetRequestDetail'),
);
const RequestList = lazy(() => import('./pages/Fleet Management/FleetRequest/RequestList/RequestList'));
const FleetRequestView = lazy(() => import('./pages/Fleet Management/FleetRequestView/FleetRequestView'));
const CreateFleetRequestNew = lazy(
  () => import('./pages/Fleet Management/NewFleetRequest/CreateFleetRequest/CreateFleetRequest'),
);
const VehicleSelectionEdit = lazy(
  () =>
    import(
      './pages/Fleet Management/NewFleetRequest/CreateFleetRequest/VehicleSelectionEdit/VehicleSelectionEdit'
    ),
);
const VehicleSpecification = lazy(
  () =>
    import(
      './pages/Fleet Management/NewFleetRequest/CreateFleetRequest/VehicleSpecification/VehicleSpecification'
    ),
);
const VehicleSpecificationUpdate = lazy(
  () =>
    import(
      './pages/Fleet Management/NewFleetRequest/CreateFleetRequest/VehicleSpecification/VehicleSpecificationUpdate'
    ),
);
const NewFleetRequest = lazy(() => import('./pages/Fleet Management/NewFleetRequest/NewFleetRequest'));
const ViewModal = lazy(() => import('./pages/Fleet Management/ViewModal/ViewModal'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword/ForgotPassword'));
const InsuranceClaims = lazy(() => import('./pages/Insurance/InsuranceClaims/InsuranceClaims'));
const InsuranceRenewals = lazy(() => import('./pages/Insurance/InsuranceRenewals/InsuranceRenewals'));
const InsuranceSummary = lazy(() => import('./pages/Insurance/InsuranceSummary/InsuranceSummary'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));
const Profile = lazy(() => import('./pages/Profile/Profile'));
const Report = lazy(() => import('./pages/Report'));
const ServerError = lazy(() => import('./pages/ServerError/ServerError'));
const ServiceGarages = lazy(() => import('./pages/Service/ServiceGarage'));
const ServiceDue = lazy(() => import('./pages/Service/ServiceDue/ServiceDue'));
const HistoryServiceDue = lazy(
  () => import('./pages/Service/ServiceDue/ServiceDueDetail/HistoryServiceDue/HistoryServiceDue'),
);
const ServiceLog = lazy(() => import('./pages/Service/ServiceLog/ServiceLog'));
const HistoryServiceLog = lazy(
  () => import('./pages/Service/ServiceLog/ServiceLogDetail/HistoryServiceLog/HistoryServiceLog'),
);
const SignIn = lazy(() => import('./pages/SignIn/SignIn'));
const ChangePassword = lazy(() => import('./pages/SignUp/ChangePassword/ChangePasswordPage'));
const PendingApproval = lazy(() => import('./pages/SignUp/PendingApproval/PendingApproval'));
const UpdatePassword = lazy(() => import('./pages/SignUp/UpdatePassword/UpdatePassword'));
const UpdateUserDetail = lazy(
  () => import('./pages/SignUp/UpdatePassword/UpdateUserDetail/UpdateUserDetail'),
);
const Support = lazy(() => import('./pages/Support/Support'));
const VehicleAlerts = lazy(() => import('./pages/VehicleAlerts/VehicleAlerts'));
const DCO = lazy(() => import('./pages/DCO/DCO'));
const AddDriver = lazy(() => import('./pages/DCO/AddDriver/AddDriver'));
const IotDeviceDetails = lazy(() => import('./pages/IotManagement/IotDeviceDetail/IotDeviceDetail'));
const Penalty = lazy(() => import('./pages/DCO/Penalty/Penalty'));
const VehicleDocumentDetails = lazy(
  () => import('./pages/Fleet Management/VehicleDetails/VehicleDocuments/VehicleDocumentDetails'),
);
const VehiclesManagement = lazy(() => import('./pages/DeliveryChalan/Vehicle/index'));
const IotConnection = lazy(() => import('./pages/DeliveryChalan/IOTInformation/IoTInformation'));
const Stocks = lazy(() => import('./pages/DeliveryChalan/AltStock/Stocks'));
const VehicleRepossess = lazy(() => import('./pages/DeliveryChalan/RRR/RRRStocks'));
const CustomAlerts = lazy(() => import('./pages/CustomAlerts'));
const CreateGeoFence = lazy(() => import('./pages/GeoFence/CreateGeoFence'));
const BreachAlerts = lazy(() => import('./pages/GeoFence/BreachAlerts'));
const BreachAlertsPerVehicle = lazy(() => import('./pages/GeoFence/BreachAlertsPerVehicle'));
const AddCustomer = lazy(() => import('./pages/Fleet Management/FleetCustomer/AddCustomer/AddCustomer'));
const EditCustomer = lazy(() => import('./pages/Fleet Management/FleetCustomer/AddCustomer/AddCustomer'));
const AddFleetRequest = lazy(() => import('./pages/Fleet Management/FleetRequest/FleetRequest'));
const EditFleetRequests = lazy(() => import('./pages/Fleet Management/FleetRequest/FleetRequest'));
const AuditDetails = lazy(() => import('./pages/Audit/AuditDetails/AuditDetails'));
const PdiDetails = lazy(() => import('./pages/Audit/PdiDetails/PdiDetails'));
const Expenses = lazy(() => import('./pages/Expenses/Expenses'));
const ExpenseDetails = lazy(() => import('./pages/Expenses/ExpenseDetails'));
const ControlRoom = lazy(() => import('./pages/ControlRoom/ControlRoom'));
const Fleetos = lazy(() => import('./pages/ControlRoom/FleetOS/Fleetos'));
const MyFleet = lazy(() => import('./pages/ControlRoom/MyFleet/MyFleet'));
const MyFleetCustomerDetails = lazy(() => import('./pages/ControlRoom/MyFleet/MyFleetCustomerDetails'));
const FleetOSAdminDetail = lazy(
  () => import('./pages/ControlRoom/FleetOS/FleetOSAdminDetail/FleetOSAdminDetail'),
);
const ManageUsers = lazy(() => import('./pages/ControlRoom/ManageUsers/ManageUsers'));
const UserDetails = lazy(() => import('./pages/ControlRoom/ManageUsers/UserDetails'));
const AuditApp = lazy(() => import('./pages/ControlRoom/AuditApp/AuditApp'));
const AuditorDetail = lazy(() => import('./pages/ControlRoom/AuditApp/AuditorDetail/AuditorDetail'));
const FleetGPT = lazy(() => import('./pages/FleetGPT/FleetGPT'));
const Leads = lazy(() => import('./pages/Leads/Leads'));

/** TODO: Move this to UAM and remove hardcoded emails */
const deliveryChallanIoTConnectivityEnable = (user) =>
  user?.email
    ? isEmailMatching(user.email, ['sixsenseadmin@alt-mobility.com', 'superadmin@alt-mobility.com'])
    : false;

/** TODO: Move this to UAM and remove hardcoded emails */
const deliveryChallanVehicleConnectivityEnable = (user) =>
  user?.email
    ? isEmailMatching(user.email, [
        'grevol@alt-mobility.com',
        'superadmin@alt-mobility.com',
        'sajeed.khan@bgauss.com',
      ])
    : false;

/** TODO: Move this to UAM and remove hardcoded emails */
const permissionForRRR = (user) => {
  if (!user?.email) return false;
  return isEmailMatching(user.email, ALLOWED_RRR_EMAILS);
};

/** TODO: Move this to UAM and remove hardcoded emails */
const reportsEnable = (user) =>
  user?.email ? isEmailMatching(user.email, ['grevol@alt-mobility.com']) : false;

export const OTHER_ROUTES = {
  NotFound: { name: 'NotFound', path: '/404', element: NotFound, props: {} },
  ServerError: {
    name: 'ServerError',
    path: '/500',
    element: ServerError,
    props: {},
  },
};

/**
 * @date 01-10-2025
 * @description
 * Router configuration for pubilc routes
 *
 * @author Nikhil Thakur
 */
export const PUBLIC_ROUTES: Record<string, IRoute> = {
  SignIn: {
    name: 'SignIn',
    path: '/signin',
    element: LoginSignUpWrapper,
    props: { component: SignIn },
  },
  UpdatePassword: {
    name: 'UpdatePassword',
    path: '/updatePassword',
    element: LoginSignUpWrapper,
    props: { component: UpdatePassword },
  },
  UpdateUserDetail: {
    name: 'UpdateUserDetail',
    path: '/updateUserDetail',
    element: LoginSignUpWrapper,
    props: { component: UpdateUserDetail },
  },
  WaitForApproval: {
    name: 'WaitForApproval',
    path: '/waitForApproval',
    element: LoginSignUpWrapper,
    props: { component: PendingApproval },
  },
  ForgotPassword: {
    name: 'ForgotPassword',
    path: '/forgotpassword',
    element: LoginSignUpWrapper,
    props: { component: ForgotPassword },
  },
  ChangePassword: {
    name: 'ChangePasswordPage',
    path: '/changePasswordPage',
    element: LoginSignUpWrapper,
    props: { component: ChangePassword },
  },
};

/**
 * @date 01-10-2025
 * @description
 * Router configuration for protected routes
 *
 * @author Nikhil Thakur
 */
export const PROTECTED_ROUTES: Record<string, IRoute> = {
  /** Protected Routes */
  Dashboard: {
    name: 'Dashboard',
    path: '/v1/dashboard',
    accessCheck: 'Home',
    element: Dashboard,
    props: {},
  },
  AddModal: {
    name: 'AddModal',
    path: '/v1/addFleet/addModal',
    accessCheck: 'Add Fleet',
    element: AddModal,
    props: {},
  },
  AddFleet: {
    name: 'AddFleet',
    path: '/v1/addFleet',
    accessCheck: 'Add Fleet',
    element: AddFleet,
    props: {},
  },
  ViewModal: {
    name: 'ViewModal',
    path: '/v1/addFleet/:id',
    accessCheck: 'Add Fleet',
    element: ViewModal,
    props: {},
  },
  EditModal: {
    name: 'EditModal',
    path: '/v1/addFleet/edit/:id',
    accessCheck: 'Add Fleet',
    element: EditModal,
    props: {},
  },
  NewFleetRequest: {
    name: 'NewFleetRequest',
    path: '/v1/fleetPartners/newFleetRequest',
    element: NewFleetRequest,
    props: {},
  },
  FleetRequests: {
    name: 'FleetRequests',
    path: '/v1/fleetPartners/fleetRequests',
    element: NewFleetRequest,
    props: {},
  },
  CreateFleetRequest: {
    name: 'CreateFleetRequest',
    path: '/v1/createFleetRequest',
    element: CreateFleetRequestNew,
    props: {},
  },
  CreateFleetRequestEdit: {
    name: 'CreateFleetRequest',
    path: '/v1/createFleetRequest/Edit',
    element: VehicleSelectionEdit,
    props: {},
  },
  VehicleSpecification: {
    name: 'VehicleSpecification',
    path: '/v1/VehicleSpecification',
    element: VehicleSpecification,
    props: {},
  },
  VehicleSpecificationUpdate: {
    name: 'VehicleSpecificationUpdate',
    path: '/v1/VehicleSpecification/:id',
    element: VehicleSpecificationUpdate,
    props: {},
  },
  FleetRequestView: {
    name: 'FleetRequestView',
    path: '/v1/FleetRequestView/:id',
    element: FleetRequestView,
    props: {},
  },
  VehicleAlert: {
    name: 'VehicleAlert',
    path: '/v1/VehicleAlert',
    element: VehicleAlert,
    props: {},
  },
  Contracts: {
    name: 'Contracts',
    path: '/v1/fleetPartners/fleetContracts',
    element: FleetContracts,
    props: {},
  },
  Customer: {
    name: 'Customer',
    path: '/v1/fleetPartners/customer',
    element: Customer,
    props: {},
  },
  FleetCustomer: {
    name: 'FleetCustomer',
    path: '/v1/fleetPartners/fleetCustomer',
    accessCheck: 'Customers',
    element: FleetCustomer,
    props: {},
  },
  FleetCustomerDetail: {
    name: 'FleetCustomerDetail',
    path: '/v1/fleetPartners/fleetCustomer/:id',
    accessCheck: 'Customers',
    element: CustomerDetail,
    props: {},
  },
  EditCustomer: {
    name: 'EditCustomer',
    path: '/v1/fleetPartners/fleetCustomer/edit/:id',
    element: EditCustomer,
    props: {},
  },
  AddCustomer: {
    name: 'AddCustomer',
    path: '/v1/fleetPartners/fleetCustomer/AddCustomer',
    element: AddCustomer,
    props: {},
  },
  FleetRequest: {
    name: 'FleetRequest',
    path: '/v1/fleetPartners/FleetRequest',
    accessCheck: 'Fleet Requests',
    element: RequestList,
    props: {},
  },
  FleetRequestDetail: {
    name: 'FleetRequestDetail',
    path: '/v1/fleetPartners/FleetRequest/:id',
    accessCheck: 'Fleet Requests',
    element: FleetRequestDetail,
    props: {},
  },
  AddFleetRequest: {
    name: 'AddFleetRequest',
    path: '/v1/fleetPartners/FleetRequest/AddFleetRequest',
    element: AddFleetRequest,
    props: {},
  },
  EditFleetRequests: {
    name: 'FleetRequests',
    path: '/v1/fleetPartners/FleetRequest/edit/:id',
    element: EditFleetRequests,
    props: {},
  },
  FleetMap: {
    name: 'FleetMap',
    path: '/v1/fleet/fleetMap',
    accessCheck: 'Fleet Map',
    element: FleetMap,
    props: {},
  },
  BatteryMap: {
    name: 'BatteryMap',
    path: '/v1/battery/batteryMap',
    accessCheck: 'Battery',
    element: BatteryMap,
    props: {},
  },
  BatteryDetails: {
    name: 'VehicleDetails',
    path: '/v1/battery/listing/:vehicleId',
    accessCheck: 'Battery',
    element: VehicleDetails,
    props: {},
  },
  BatteryListing: {
    name: 'FleetMap',
    path: '/v1/battery/listing',
    accessCheck: 'Battery',
    element: BatteryVehicles,
    props: {},
  },
  FleetVehiclesListing: {
    name: 'FleetVehiclesListing',
    path: '/v1/fleet/fleetVehiclesListing',
    accessCheck: 'Vehicles',
    element: FleetVehiclesListing,
    props: {},
  },
  RCFitness: {
    name: 'RCFitness',
    path: '/v1/rc-fitness',
    accessCheck: 'RC Fitness',
    element: RCFitness,
    props: {},
  },
  CreateGeoFence: {
    name: 'CreateGeoFence',
    path: '/v1/geofence/createGeofence',
    element: CreateGeoFence,
    props: {},
  },
  BreachAlerts: {
    name: 'BreachAlerts',
    path: '/v1/geofence/breachAlerts',
    element: BreachAlerts,
    props: {},
  },
  BreachAlertsPerVehicle: {
    name: 'BreachAlertsPerVehicle',
    path: '/v1/geofence/breachAlerts/:vehicleId',
    element: BreachAlertsPerVehicle,
    props: {},
  },
  Report: {
    name: 'Report',
    path: '/v1/reports/report',
    accessCheck: 'Report',
    element: Report,
    extraAccessCheck: reportsEnable,
    props: {},
  },
  ChallanDetails: {
    name: 'ChallanDetails',
    path: '/v1/reports/challanDetails',
    accessCheck: 'Report',
    element: ChallanDetails,
    props: {},
  },
  CustomerReports: {
    name: 'CustomerReports',
    path: '/v1/reports/customerReports',
    accessCheck: 'Usage Reports',
    nestedAccessCheck: ['Report', 'Usage Reports'],
    element: CustomerReports,
    props: {},
  },
  // IOT: {
  //   name: 'IOT Management',
  //   path: '/v1/iot',
  //   element: IotManagement,
  //   props: {},
  // },
  IOTDetails: {
    name: 'IOT Details',
    path: '/v1/iot/iotDetails/:imei',
    element: IotDeviceDetails,
    props: {},
  },
  VehicleDetails: {
    name: 'VehicleDetails',
    path: '/v1/fleet/fleetVehiclesListing/:vehicleId',
    accessCheck: 'Vehicles',
    element: VehicleDetails,
    props: {},
  },
  ImmobilizationHistory: {
    name: 'ImmobilizationHistory',
    path: '/v1/fleet/fleetVehiclesListing/immobilization-history/:vehicleId',
    element: MobilizationHistory,
    props: {},
  },
  VehicleDocuments: {
    name: 'VehicleDocuments',
    path: '/v1/fleet/fleetVehiclesListing/:vehicleId/:document',
    element: VehicleDocumentDetails,
    props: {},
  },
  MemberDetail: {
    name: 'MemberDetail',
    // path: "/v1/adminModel/memberDetail/:memberId",
    path: '/v1/adminModel/MemberDetail',
    accessCheck: 'Admin Panel',
    element: MemberDetail,
    props: {},
  },
  FleetAnalytics: {
    name: 'FleetAnalytics',
    path: '/v1/fleetAnalytics',
    accessCheck: 'Fleet Analysis',
    element: FleetAnalytics,
    props: {},
  },
  ServiceGarages: {
    name: 'ServiceGarages',
    path: '/v1/service/service-garages',
    element: ServiceGarages,
    props: {},
  },
  ServiceDue: {
    name: 'ServiceDue',
    path: '/v1/service/serviceDue',
    element: ServiceDue,
    props: {},
  },
  ServiceDueDetail: {
    name: 'ServiceDueDetail',
    path: '/v1/service/serviceDue/:id',
    element: ServiceDueDetail,
    props: {},
  },
  EditServiceDueDetail: {
    name: 'EditServiceDueDetail',
    path: '/v1/service/serviceDue/Edit/:id',
    element: EditServiceDueDetail,
    props: {},
  },
  HistoryServiceLog: {
    name: 'HistoryServiceLog',
    path: '/v1/service/serviceLog/History/:id',
    element: HistoryServiceLog,
    props: {},
  },
  HistoryServiceDue: {
    name: 'HistoryServiceDue',
    path: '/v1/service/serviceDue/History/:id',
    element: HistoryServiceDue,
    props: {},
  },
  ServiceLog: {
    name: 'ServiceLog',
    path: '/v1/service/serviceLog',
    element: ServiceLog,
    props: {},
  },
  ServiceLogDetail: {
    name: 'ServiceLogDetail',
    path: '/v1/service/serviceLog/:id',
    element: ServiceLogDetail,
    props: {},
  },
  EditServiceLogDetail: {
    name: 'EditServiceLogDetail',
    path: '/v1/service/serviceLog/Edit/:id',
    element: EditServiceLogDetail,
    props: {},
  },
  Alerts: {
    name: 'Alerts',
    accessCheck: 'Alerts',
    path: '/v1/alerts/alert-notification',
    element: Alerts,
    props: {},
  },
  VehicleAlerts: {
    name: 'VehicleAlerts',
    path: '/v1/alerts/VehicleAlerts',
    element: VehicleAlerts,
    props: {},
  },
  CustomAlerts: {
    name: 'CustomAlerts',
    path: '/v1/alerts/custom-alerts',
    element: CustomAlerts,
    props: {},
  },
  AlertConfig: {
    name: 'AlertConfig',
    path: '/v1/alerts/alert-config',
    accessCheck: 'Alert Config',
    nestedAccessCheck: ['Alerts', 'Alert Config'],
    element: AlertConfig,
    props: {},
  },
  DriverInfo: {
    name: 'DriverInfo',
    path: '/v1/driverInfo',
    accessCheck: 'Driver Info',
    element: DriverInfo,
    props: {},
  },
  DCO: {
    name: 'DCO',
    path: '/v1/DCO/onboarding',
    accessCheck: 'DCO',
    element: DCO,
    props: {},
  },
  // ManagePayments: {
  //   name: 'ManagePayments',
  //   path: '/v1/DCO/manage-payments',
  //   element: ManagePayments,
  //   props: {},
  // },
  DriverDetails: {
    name: 'DriverDetails',
    path: '/v1/DCO/DriverDetails/:id',
    element: DriverDetails,
    props: {},
  },
  AddDriver: {
    name: 'AddDriver',
    path: '/v1/DCO/add-driver',
    element: AddDriver,
  },
  Penalty: {
    name: 'Penalty',
    path: '/v1/DCO/penalty',
    element: Penalty,
    props: {},
  },
  ChargingPoints: {
    name: 'ChargingPoints',
    path: '/v1/ecosystems/chargingPoints',
    accessCheck: 'Charging points',
    element: ChargingPoints,
    props: {},
  },
  // ServiceGarages: {
  //   name: 'ServiceGarages',
  //   path: '/v1/ecosystems/serviceGarages',
  //   element: ServiceGarages,
  //   props: {},
  // },
  InsuranceGroup: {
    name: 'InsuranceGroup',
    path: '/v1/insurance',
    accessCheck: 'Insurance',
    element: InsuranceGroup,
    props: {},
  },
  InsuranceClaims: {
    name: 'InsuranceClaims',
    path: '/v1/insurance/insuranceClaims',
    accessCheck: 'Insurance',
    element: InsuranceClaims,
    props: {},
  },
  InsuranceRenewals: {
    name: 'InsuranceRenewals',
    path: '/v1/insurance/insuranceRenewals',
    accessCheck: 'Insurance',
    element: InsuranceRenewals,
    props: {},
  },
  RaiseNewInsuranceClaim: {
    name: 'RaiseNewInsuranceClaim',
    path: '/v1/insurance/raiseNewClaim',
    accessCheck: 'Insurance',
    element: RaiseNewInsuranceClaim,
    props: {},
  },
  InsuranceSummary: {
    name: 'InsuranceSummary',
    path: '/v1/insurance/:id',
    accessCheck: 'Insurance',
    element: InsuranceSummary,
    props: {},
  },
  AdminPanel: {
    name: 'AdminPanel',
    path: '/v1/adminModel',
    accessCheck: 'Admin Panel',
    element: AdminPanel,
    props: {},
  },
  Finance: {
    name: 'Finance',
    path: '/v1/finance',
    accessCheck: 'Finance',
    element: Finance,
    props: {},
  },
  AssetAnalytics: {
    name: 'AssetAnalytics',
    path: '/v1/assetAnalytics',
    accessCheck: 'Asset Analytics',
    element: AssetAnalyticsDashboard,
    // element: Finance,
    props: {},
  },
  Support: {
    name: 'Support',
    path: '/v1/support',
    accessCheck: 'Support',
    element: Support,
    props: {},
  },
  Service: {
    name: 'Service',
    path: '/v1/service',
    accessCheck: 'Service',
    element: ServiceSummary,
    props: {},
  },
  Audit: {
    name: 'Audit',
    path: '/v1/audit',
    accessCheck: 'Audit',
    element: Audit,
    props: {},
  },
  ManageExpense: {
    name: 'ManageExpense',
    path: '/v1/expense',
    accessCheck: 'Manage Expenses',
    element: Expenses,
    props: {},
  },
  ExpenseDetails: {
    name: 'ExpenseDetails',
    path: '/v1/expense/:id',
    accessCheck: 'Audit',
    element: ExpenseDetails,
    props: {},
  },
  AccessoriesManagement: {
    name: 'AccessoriesManagement',
    path: '/v1/accessories-management',
    accessCheck: 'Accessories Management',
    element: Accessories,
    props: {},
  },
  // AuditDetail: {
  //   name: 'AuditDetail',
  //   path: '/v1/audit/:id/CurrentCycle/:date',
  //   element: AuditDetail,
  //   props: {},
  // },
  // AuditPastDetail: {
  //   name: 'AuditDetail',
  //   // path: "/v1/audit/auditDetail/:id/Past Cycle :date",
  //   path: '/v1/audit/:id/PastCycle/:date',
  //   // path: "/v1/audit/:datePastCycle/:idPastCycle",
  //   element: AuditPastDetail,
  //   props: {},
  // },
  ServiceRequestForm: {
    name: 'Service',
    path: '/v1/service/serviceRequestForm',
    accessCheck: 'Service',
    element: ServiceRequestForm,
    props: {},
  },
  CompleteProfile: {
    name: 'Complete Profile',
    path: '/v1/completeprofile',
    accessCheck: 'Complete Profile',
    element: Profile,
    props: {},
  },
  Profile: {
    name: 'Profile',
    path: '/v1/profile/:id',
    accessCheck: 'Profile',
    element: CustomerView,
    props: {},
  },
  DataVault: {
    name: 'Data Valut',
    path: '/v1/dataVault',
    element: Profile,
    props: {},
  },
  VehicleInformation: {
    name: 'Vehicle Connectivity',
    path: '/v1/deliver-challan/vehicle-connectivity-management',
    accessCheck: 'Vhicle Connectivity',
    nestedAccessCheck: ['Delivery Challan', 'Vhicle Connectivity'],
    extraAccessCheck: deliveryChallanVehicleConnectivityEnable,
    element: VehiclesManagement,
    props: {},
  },
  // VehicleConnectivityCheck: {
  //   name: 'VehicleConnectivityCheck',
  //   path: '/v1/deliver-challan/vehicle-connectivity-check',
  //   accessCheck: 'Mock Vehicle Connect',
  //   nestedAccessCheck: ['Delivery Challan', 'Mock Vehicle Connect'],
  //   extraAccessCheck: deliveryChallanVehicleConnectivityEnable,
  //   element: VehicleConnectivityCheck,
  //   props: {},
  // },
  Hubs: {
    name: 'Manage Hubs',
    path: `/v1/hubs-management`,
    accessCheck: 'Hubs Management',
    element: Hubs,
    extraAccessCheck: (user) => user?.roles?.includes('SuperAdmin'),
    props: {},
  },
  IOTConnection: {
    name: 'IoT Connection',
    path: '/v1/deliver-challan/iot-connectivity-management',
    accessCheck: 'Iot Connectivity',
    nestedAccessCheck: ['Delivery Challan', 'Iot Connectivity'],
    extraAccessCheck: deliveryChallanIoTConnectivityEnable,
    element: IotConnection,
    props: {},
  },
  VehicleStocks: {
    name: 'Alt Stocks',
    path: '/v1/deliver-challan/vehicle-stocks',
    accessCheck: 'Vehicle Stocks',
    nestedAccessCheck: ['Delivery Challan', 'Vehicle Stocks'],
    extraAccessCheck: (user) => user?.email.includes('superadmin@alt-mobility.com'),
    element: Stocks,
    props: {},
  },
  VehicleReprocess: {
    name: 'Vehicle Reprocessing',
    path: '/v1/deliver-challan/vehicle-management',
    accessCheck: 'RRR',
    element: VehicleRepossess,
    extraAccessCheck: permissionForRRR,
    props: {},
  },
  EOLVehicle: {
    name: 'EOL',
    path: '/v1/deliver-challan/EOL-vehicle',
    accessCheck: 'EOL Vehicle',
    element: EOLVehicle,
    props: {},
  },
  BqUpload: {
    name: 'BigQuery Upload',
    path: `${import.meta.env.VITE_API_URL_V2}/bigquery/upload-csv-form`,
    element: '',
    props: {},
  },
  AuditDetails: {
    path: '/v1/audit/:id',
    name: 'Audit Details',
    accessCheck: 'Audit',
    element: AuditDetails,
    props: {},
  },
  PdiDetails: {
    path: '/v1/pdi/:id',
    name: 'PDI Details',
    accessCheck: 'Audit',
    element: PdiDetails,
    props: {},
  },
  ControlRoom: {
    name: 'Control Room',
    path: '/v1/control-room',
    element: ControlRoom,
    props: {},
  },
  Fleetos: {
    name: 'Fleetos',
    path: '/v1/control-room/fleetos',
    element: Fleetos,
    props: {},
  },
  MyFleet: {
    name: 'My Fleet',
    path: '/v1/control-room/my-fleet',
    element: MyFleet,
    props: {},
  },
  MyFleetCustomerDetails: {
    name: 'My Fleet Customer Details',
    path: '/v1/control-room/my-fleet/customer-details',
    element: MyFleetCustomerDetails,
    props: {},
  },
  FleetOSAdminDetail: {
    name: 'FleetOS Admin Detail',
    path: '/v1/control-room/fleetos/admin-detail',
    element: FleetOSAdminDetail,
    props: {},
  },
  ManageUsers: {
    name: 'Manage Users',
    path: '/v1/control-room/manage-users',
    element: ManageUsers,
    extraAccessCheck: (user) => user?.email.includes('superadmin@alt-mobility.com'),
    props: {},
  },
  UserDetails: {
    name: 'User Details',
    path: '/v1/control-room/manage-users/user-details',
    element: UserDetails,
    extraAccessCheck: (user) => user?.email.includes('superadmin@alt-mobility.com'),
    props: {},
  },
  AuditApp: {
    name: 'Audit App',
    path: '/v1/control-room/audit-app',
    element: AuditApp,
    nestedAccessCheck: ['Control Room', 'Audit App'],
    extraAccessCheck: (user) => user?.email.includes('superadmin@alt-mobility.com'),
    props: {},
  },
  AuditorDetail: {
    name: 'Auditor Detail',
    path: '/v1/control-room/audit-app/auditor-detail',
    element: AuditorDetail,
    nestedAccessCheck: ['Control Room', 'Audit App'],
    extraAccessCheck: (user) => user?.email.includes('superadmin@alt-mobility.com'),
    props: {},
  },
  FleetGPT: {
    name: 'FleetGPT',
    path: '/v1/fleet-gpt',
    accessCheck: 'FleetGPT',
    element: FleetGPT,
    extraAccessCheck: (user) => user?.email === 'superadmin@alt-mobility.com',
    props: {},
  },
  Leads: {
    name: 'Leads',
    path: '/v1/leads',
    accessCheck: 'Leads',
    element: Leads,
    props: {},
  },
};

export interface IRoute {
  name: string;
  path: string;
  accessCheck?: string;
  nestedAccessCheck?: [string, string];
  props?: object;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  element: any; // TODO: can't provide typescript here for now, due to different types of component dependencies, requires more time to refactor
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extraAccessCheck?: (user: any) => boolean;
}
