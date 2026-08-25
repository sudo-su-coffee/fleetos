import { Accordion, Badge, Button, Dropdown, Image, Nav, Navbar } from '@themesberg/react-bootstrap';
import { useState, useEffect } from 'react';
import { AiOutlineAlert } from 'react-icons/ai';
import { BiSupport } from 'react-icons/bi';
import { BsHourglassSplit } from 'react-icons/bs';
import { FaSignOutAlt, FaTimes } from 'react-icons/fa';
import { GoChecklist } from 'react-icons/go';
import { HiOutlineTemplate } from 'react-icons/hi';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { MdCurrencyRupee } from 'react-icons/md';
import {
  RiAddCircleLine,
  RiBarChartHorizontalLine,
  RiBattery2ChargeLine,
  RiDashboardLine,
  RiDeviceLine,
  RiErrorWarningLine,
  RiHandCoinLine,
  RiHomeLine,
  RiPieChartLine,
  RiQuestionLine,
  RiShieldLine,
  RiSteeringLine,
  RiTeamLine,
  RiTruckLine,
  RiUser3Line,
} from 'react-icons/ri';
import { SiHubspot } from 'react-icons/si';
import { TbBrandGoogleBigQuery } from 'react-icons/tb';
import { MdDeviceHub } from 'react-icons/md';
import { Link, useLocation } from 'react-router-dom';
import { CSSTransition } from 'react-transition-group';
import SimpleBar from 'simplebar-react';
import Logo from '../assets/img/Logo.svg';
import { useAuth } from '../hooks/useAuth';
import { usePermissions } from '../hooks/usePermissions';
import { useAppSelector } from '../hooks/redux-hooks';
import { PROTECTED_ROUTES, PUBLIC_ROUTES } from '../AppRoutes';
import { ALLOWED_RRR_EMAILS, isEmailMatching } from '../utils/methods/methods';
import './Sidebar.scss';

const Sidebar = () => {
  const { user } = useAuth();
  const { getPermissions, isAccessible, isAccessibleNested, moduleList } = usePermissions();
  const isCollapsed = useAppSelector((state) => state.sidebar.isCollapsed);

  const userName = () => {
    if (user) {
      return user?.email?.split('@')[0];
    }
    return '';
  };

  // Add access control to account specific
  const deliveryChallanIoTConnectivityEnable = user?.email
    ? isEmailMatching(user.email, ['sixsenseadmin@alt-mobility.com', 'superadmin@alt-mobility.com'])
    : false;
  const superAdminEmailPermission = user?.email
    ? isEmailMatching(user.email, ['superadmin@alt-mobility.com'])
    : false;
  const deliveryChallanVehicleConnectivityEnable = user?.email
    ? isEmailMatching(user?.email, [
        'grevol@alt-mobility.com',
        'superadmin@alt-mobility.com',
        'sajeed.khan@bgauss.com',
      ])
    : false;

  const reportsEnable = user?.email ? isEmailMatching(user.email, ['grevol@alt-mobility.com']) : false;

  const permissionForRRR = (email) => {
    if (!email) return false;
    return isEmailMatching(email, ALLOWED_RRR_EMAILS);
  };
  /**
   * to make geofence visible in uat,
   * for customers Bijliride Private Limited, Evify Logitech Private Limited,
   * EV91Technologies Private Limited and chandnibhatnagr19@gmail.com
   **/
  const isGeofenceVisible =
    user?.email.includes('customer42@email.com') ||
    user?.cust_id === 42 ||
    user?.email.includes('customer39@email.com') ||
    user?.cust_id === 39 ||
    user?.email.includes('chandnibhatnagr19@gmail.com') ||
    user?.cust_id === 18 ||
    user?.email.includes('jaspreet@bluwheelz.co.in') ||
    user?.cust_id === 84 ||
    user?.email.includes('karan.e3@evify.co.in') ||
    user?.cust_id === 201 ||
    user?.email.includes('harsh@evify.co.in') ||
    user?.cust_id === 205 ||
    user?.email.includes('aditya.srops@evify.co.in') ||
    user?.cust_id === 203 ||
    user?.email.includes('himanshu.ops@evify.co.in') ||
    user?.cust_id === 201 ||
    user?.email.includes('shashank.ops@evify.co.in') ||
    user?.cust_id === 215 ||
    user?.email.includes('shivam@bijliride.com') ||
    user?.cust_id === 5 ||
    user?.email.includes('rohith.kumar@ev91riderz.com') ||
    user?.cust_id === 234;
  let data = [
    // {
    //   id: 1,
    //   title: 'Home',
    //   icon: RiHomeLine,
    //   children: [],
    //   link: PROTECTED_ROUTES.Dashboard.path,
    //   visible: isAccessible('Home'),
    //   disabled: false,
    // },
    {
      id: 25,
      title: 'Control Room',
      icon: RiDashboardLine,
      visible: superAdminEmailPermission || isAccessible('Control Room'),
      eventKey: 'v1/control-room/',
      disabled: false,
      children: [
        {
          id: '25_1',
          title: 'Fleetos',
          link: PROTECTED_ROUTES.Fleetos.path,
          visible: superAdminEmailPermission || (isAccessibleNested('Control Room', 'Fleetos') ?? false),
        },
        {
          id: '25_2',
          title: 'My Fleet',
          link: PROTECTED_ROUTES.MyFleet.path,
          visible: superAdminEmailPermission || (isAccessibleNested('Control Room', 'My Fleet') ?? false),
        },
        {
          id: '25_4',
          title: 'Audit App',
          link: PROTECTED_ROUTES.AuditApp.path,
          visible: superAdminEmailPermission || (isAccessibleNested('Control Room', 'Audit App') ?? false),
        },
        {
          id: '25_3',
          title: 'Manage Users',
          link: PROTECTED_ROUTES.ManageUsers.path,
          visible: superAdminEmailPermission,
        },
      ],
    },
    // {
    //   id: 101,
    //   title: 'Asset Analytics',
    //   icon: MdCurrencyRupee,
    //   children: [],
    //   visible: isAccessible('Asset Analytics'),
    //   link: PROTECTED_ROUTES.AssetAnalytics.path,
    //   disabled: false,
    // },
    {
      id: 2,
      title: 'Add Modal',
      icon: RiAddCircleLine,
      children: [],
      visible: isAccessible('Add Fleet'),
      link: PROTECTED_ROUTES.AddFleet.path,
      disabled: false,
    },
    {
      id: 3,
      title: 'Fleet Partners',
      icon: RiUser3Line,
      children: [
        // {
        //   id: "3_3",
        //   title: "New Signups",
        //   link: PROTECTED_ROUTES.Customer.path,
        //   visible: true,
        // },
        // {
        //   id: "3_1",
        //   title: "New Requests",
        //   link: PROTECTED_ROUTES.NewFleetRequest.path,
        //   visible: true,
        // },
        {
          id: '3_1',
          title: 'Customers',
          link: PROTECTED_ROUTES.FleetCustomer.path,
          visible: isAccessible('Customers'),
          // visible: true,
        },
        {
          id: '3_2',
          title: 'Fleet Request',
          link: PROTECTED_ROUTES.FleetRequest.path,
          visible: isAccessible('Fleet Requests'),
          // visible: true,
        },
        // {
        //   id: "3_4",
        //   title: "Contracts",
        //   link: PROTECTED_ROUTES.Contracts.path,
        //   visible: true,
        // },
      ],
      visible: isAccessible('Fleet Requests') || isAccessible('Fleet Partners') || isAccessible('Customers'),
      eventKey: 'v1/fleetPartners/',
      disabled: false,
    },
    {
      id: 27,
      title: 'Leads',
      icon: RiTeamLine,
      children: [],
      visible: isAccessible('Leads'),
      link: PROTECTED_ROUTES.Leads.path,
      disabled: false,
    },
    {
      id: 4,
      title: 'Fleet',
      icon: RiTruckLine,
      children: [
        {
          id: '4_1',
          title: 'Fleet Map',
          link: PROTECTED_ROUTES.FleetMap.path,
          visible: isAccessible('Fleet Map'),
        },
        {
          id: '4_2',
          title: 'Vehicles',
          link: PROTECTED_ROUTES.FleetVehiclesListing.path,
          visible: isAccessible('Vehicles'),
        },
      ],
      visible: isAccessible('Fleet'),
      eventKey: 'v1/fleet/',
      disabled: false,
    },
    {
      id: 26,
      title: 'RC Fitness',
      icon: IoDocumentTextOutline,
      children: [],
      visible: isAccessible('RC Fitness'),
      link: PROTECTED_ROUTES.RCFitness.path,
      disabled: false,
    },
    {
      id: 5,
      title: 'Battery',
      icon: RiBattery2ChargeLine,
      visible: isAccessible('Battery'),
      eventKey: 'v1/battery/',
      disabled: false,
      children: [
        {
          id: '5_1',
          title: 'Battery Map',
          link: PROTECTED_ROUTES.BatteryMap.path,
          visible: isAccessible('Battery'),
        },
        {
          id: '5_2',
          title: 'Battery List',
          link: PROTECTED_ROUTES.BatteryListing.path,
          visible: isAccessible('Battery'),
        },
      ],
    },
    {
      id: 30,
      title: 'Geofence',
      icon: RiTruckLine,
      children: [
        {
          id: '30_1',
          title: 'Create Geofence',
          link: PROTECTED_ROUTES.CreateGeoFence.path,
          // visible: getAccessibleValue("Geofence"),
          visible: isGeofenceVisible,
        },
        {
          id: '30_2',
          title: 'Geofence Alerts',
          link: PROTECTED_ROUTES.BreachAlerts.path,
          // visible: getAccessibleValue("Geofence"),
          visible: isGeofenceVisible,
        },
      ],
      // visible: getAccessibleValue("Geofence"),
      visible: isGeofenceVisible,
      eventKey: 'v1/geofence/',
      disabled: false,
    },
    {
      id: 38,
      title: 'DCO',
      icon: HiOutlineTemplate,
      visible: isAccessible('DCO'),
      eventKey: 'v1/DCO/',
      disabled: false,
      children: [
        {
          id: '38_1',
          title: 'Onboarding',
          link: PROTECTED_ROUTES.DCO.path,
          visible: true,
        },
        // {
        //   id: '38_2',
        //   title: 'Penalty',
        //   link: PROTECTED_ROUTES.Penalty.path,
        //   visible: true,
        // },
        // {
        //   id: '38_3',
        //   title: 'Manage Payments',
        //   link: PROTECTED_ROUTES.ManagePayments.path,
        //   visible: true,
        // },
      ],
    },
    {
      id: 15,
      title: 'Alerts',
      icon: AiOutlineAlert,
      visible: isAccessible('Alerts'),
      eventKey: 'v1/alerts/',
      disabled: false,
      children: [
        {
          id: 15.1,
          title: 'Alerts Notification',
          visible: isAccessibleNested('Alerts', 'Alert Notifications'),
          link: PROTECTED_ROUTES.Alerts.path,
          disabled: false,
        },
        {
          id: 15.2,
          title: 'Vehicle Alerts',
          visible:
            (user?.accessType === 1 &&
              user?.roles?.indexOf('Manufacturer') === -1 &&
              user?.roles?.indexOf('Financing') === -1) ||
            isAccessibleNested('Alerts', 'Vehicle Alerts'),
          link: PROTECTED_ROUTES.VehicleAlerts.path,
          disabled: false,
        },
        {
          id: 15.3,
          title: 'Custom Alerts',
          visible: isGeofenceVisible || isAccessibleNested('Alerts', 'Custom Alerts'),
          link: PROTECTED_ROUTES.CustomAlerts.path,
          disabled: false,
        },
        {
          id: 15.4,
          title: 'Alert Config',
          visible: isAccessible('Alert Config') || isAccessibleNested('Alerts', 'Alert Config'),
          link: PROTECTED_ROUTES.AlertConfig.path,
          disabled: false,
        },
      ],
    },
    {
      id: 7,
      title: 'Service',
      icon: RiErrorWarningLine,
      children: [
        {
          id: '4_1',
          title: 'Garages List',
          link: PROTECTED_ROUTES.ServiceGarages.path,
          visible: isAccessible('Service'),
        },

        {
          id: '4_2',
          title: 'Service Due',
          link: PROTECTED_ROUTES.ServiceDue.path,
          visible: true,
        },
        {
          id: '4_3',
          title: 'Service Log',
          link: PROTECTED_ROUTES.ServiceLog.path,
          visible: true,
        },
      ],
      visible: isAccessible('Service'),
      eventKey: 'v1/service/',
      disabled: false,
    },
    {
      id: 18,
      title: 'Reports',
      icon: IoDocumentTextOutline,
      visible:
        isAccessible('Report') ||
        reportsEnable ||
        isAccessible('Usage Reports') ||
        isAccessibleNested('Report', 'Challan Details'),
      eventKey: 'v1/reports/',
      disabled: false,
      children: [
        // {
        //   id: 18_1,
        //   title: 'Report',
        //   link: PROTECTED_ROUTES.Report.path,
        //   visible:
        //     reportsEnable || superAdminEmailPermission || isAccessibleNested('Report', 'Report'),
        // },
        {
          id: 18_2,
          title: 'Challan Details',
          link: PROTECTED_ROUTES.ChallanDetails.path,
          visible: superAdminEmailPermission || isAccessibleNested('Report', 'Challan Details'),
        },
        {
          id: 18_3,
          title: 'Usage Reports',
          link: PROTECTED_ROUTES.CustomerReports.path,
          visible:
            superAdminEmailPermission ||
            user?.cust_id === 39 ||
            user?.cust_id === 442 ||
            user?.cust_id === 234 ||
            isAccessibleNested('Report', 'Usage Reports') ||
            isAccessible('Usage Reports'),
        },
      ],
    },
    {
      id: 21,
      title: 'Delivery Challan',
      icon: RiBarChartHorizontalLine,
      visible:
        deliveryChallanIoTConnectivityEnable ||
        deliveryChallanVehicleConnectivityEnable ||
        permissionForRRR(user?.email) ||
        isAccessible('Delivery Challan') ||
        isAccessibleNested('Delivery Challan', 'Vehicle Stocks') ||
        isAccessible('Vehicle Stocks') ||
        isAccessibleNested('Delivery Challan', 'RRR') ||
        isAccessible('RRR') ||
        isAccessibleNested('Delivery Challan', 'Iot Connectivity') ||
        isAccessible('Iot Connectivity') ||
        isAccessibleNested('Delivery Challan', 'Mock Vehicle Connect') ||
        isAccessible('Mock Vehicle Connect') ||
        isAccessibleNested('Delivery Challan', 'Vhicle Connectivity') ||
        isAccessible('Vhicle Connectivity'),

      eventKey: 'v1/deliver-challan/',
      disabled: false,
      children: [
        {
          id: 21_1,
          title: 'IoT Connectivity',
          link: PROTECTED_ROUTES.IOTConnection.path,
          // visible: isAccessible("Delivery Challan", "Iot Connectivity"),
          visible:
            deliveryChallanIoTConnectivityEnable ||
            isAccessibleNested('Delivery Challan', 'Iot Connectivity') ||
            isAccessible('Iot Connectivity'),
        },
        {
          id: 21_2,
          title: 'Mock Vehicle Connectivity',
          link: PROTECTED_ROUTES.VehicleConnectivityCheck.path,
          // visible: isAccessible("Delivery Challan", "Vhicle Connectivity"),
          visible:
            deliveryChallanVehicleConnectivityEnable ||
            isAccessible('Mock Vehicle Connect') ||
            isAccessibleNested('Delivery Challan', 'Mock Vehicle Connect'),
        },
        {
          id: 21_3,
          title: 'Vehicle Connectivity',
          link: PROTECTED_ROUTES.VehicleInformation.path,
          // visible: isAccessible("Delivery Challan", "Vhicle Connectivity"),
          visible:
            deliveryChallanVehicleConnectivityEnable ||
            isAccessibleNested('Delivery Challan', 'Vhicle Connectivity') ||
            isAccessible('Vhicle Connectivity'),
        },
        {
          id: 21_4,
          title: 'Vehicle Stocks',
          link: PROTECTED_ROUTES.VehicleStocks.path,
          visible:
            isAccessible('Vehicle Stocks') ||
            isAccessibleNested('Delivery Challan', 'Vehicle Stocks') ||
            superAdminEmailPermission,
        },
        {
          id: 21_3,
          title: 'RRRR',
          link: PROTECTED_ROUTES.VehicleReprocess.path,
          visible:
            isAccessible('RRR') ||
            isAccessibleNested('Delivery Challan', 'RRR') ||
            permissionForRRR(user?.email, 'RRR') ||
            getPermissions('RRR')?.length > 0,
        },
        {
          id: 21_5,
          title: 'EOL',
          link: PROTECTED_ROUTES.EOLVehicle.path,
          visible: isAccessible('EOL Vehicle') || isAccessibleNested('Delivery Challan', 'EOL Vehicle'),
        },
      ],
    },
    {
      id: 23,
      title: 'Audit',
      icon: GoChecklist,
      children: [],
      visible: isAccessible('Audit'),
      link: PROTECTED_ROUTES.Audit.path,
      disabled: false,
    },
    {
      id: 24,
      title: 'Manage Expenses',
      icon: RiHandCoinLine,
      children: [],
      visible: superAdminEmailPermission || isAccessible('Manage Expenses'),
      link: PROTECTED_ROUTES.ManageExpense.path,
      disabled: false,
    },
    {
      id: 29,
      title: 'Accessories',
      icon: MdDeviceHub,
      children: [],
      visible: isAccessible('Accessories Management'),
      link: PROTECTED_ROUTES.AccessoriesManagement.path,
      disabled: false,
    },
    // {
    //   id: 20,
    //   title: 'IoT Management',
    //   icon: RiDeviceLine,
    //   children: [],
    //   visible: isAccessible('Iot Device Management'),
    //   link: PROTECTED_ROUTES.IOT.path,
    //   disabled: false,
    // },
    {
      id: 8,
      title: 'Insurance',
      icon: RiShieldLine,
      children: [],
      visible: isAccessible('Insurance'),
      link: PROTECTED_ROUTES.InsuranceGroup.path,
      disabled: false,
    },
    // {
    //   id: 11,
    //   title: 'Complete Profile',
    //   icon: RiHandCoinLine,
    //   children: [],
    //   visible: getAccessibleValue('Complete Profile'),
    //   link: PROTECTED_ROUTES.CompleteProfile.path,
    //   disabled: false,
    // },
    // {
    //   id: 13,
    //   title: 'Profile',
    //   icon: RiHandCoinLine,
    //   children: [],
    //   visible: getAccessibleValue('Profile'),
    //   link: user.cust_id ? PROTECTED_ROUTES.Profile.path.replaceAll(':id', user.cust_id.toString()) : null,
    //   disabled: false,
    // },

    // {
    //   id: "14",
    //   title: "Service Requests",
    //   link:
    //   allowedModules["Service Requests"] ?
    //   PROTECTED_ROUTES.ServiceRequests.path
    //   : ""
    //   ,
    //   icon: RiShieldLine,
    //   children: [],
    //   visible: allowedModules["Service Requests"],
    //   disabled: !allowedModules["Service Requests"]
    // },
    //* Delivery challan module
    {
      id: 21,
      title: 'BigQuery Import',
      icon: TbBrandGoogleBigQuery,
      visible: superAdminEmailPermission || isAccessible('BigQuery Import'),
      eventKey: 'v2/bigquery/upload-csv-form',
      link: PROTECTED_ROUTES.BqUpload.path,
      target: '_blank',
      disabled: false,
      children: [],
    },
    {
      id: 22,
      title: 'Hubs Management',
      icon: SiHubspot,
      visible: superAdminEmailPermission || isAccessible('Hubs Management'),
      eventKey: '/hubs',
      link: PROTECTED_ROUTES.Hubs.path,
      children: [],
    },

    /********************* HIDDEN ON PROD **********************/
    import.meta.env.VITE_ENVIRONMENT === 'development' && {
      id: 101,
      title: 'In Progress',
      icon: BsHourglassSplit,
      children: [
        {
          id: 5,
          title: 'Fleet Analysis',
          icon: RiPieChartLine,
          // children: [],
          visible: isAccessible('Fleet Analysis'),
          link: PROTECTED_ROUTES.FleetAnalytics.path,
          // disabled: false,
        },
        {
          id: 16,
          title: 'Driver Info',
          icon: RiSteeringLine,
          children: [],
          visible: isAccessible('Driver Info'),
          link: PROTECTED_ROUTES.DriverInfo.path,
          disabled: false,
        },
        {
          id: 9,
          title: 'Finance',
          icon: RiHandCoinLine,
          children: [],
          visible: isAccessible('Finance'),
          link: PROTECTED_ROUTES.Finance.path,
          disabled: false,
        },
        // {
        //   id: 10,
        //   title: 'Support',
        //   icon: BiSupport,
        //   children: [],
        //   visible: isAccessible('Support'),
        //   link: PROTECTED_ROUTES.Support.path,
        //   disabled: false,
        // },
        {
          id: 15,
          title: 'User Management',
          icon: RiTeamLine,
          link: PROTECTED_ROUTES.AdminPanel.path,
          visible: user.accessType === 1,
          disabled: false,
        },
        {
          id: '7_1',
          title: 'Charging Points',
          link: PROTECTED_ROUTES.ChargingPoints.path,
          visible: isAccessible('Charging points'),
        },
      ],
      visible: true,
      eventKey: 'in_progress/',
      link: PROTECTED_ROUTES.FleetAnalytics.path,
      disabled: false,
    },
  ];

  const windowOpen = () => {
    window.open('https://metabase.alt-mobility.com/');
  };

  const adminOpen = () => {
    window.open(`${import.meta.env.VITE_DJANGO_URL}`);
  };

  let data2 = [
    import.meta.env.VITE_ENVIRONMENT === 'development' && {
      id: 1,
      title: 'Metabase',
      icon: RiQuestionLine,
      children: [],
      visible: isAccessible('Metabase'),
      onClick: windowOpen,
      disabled: false,
    },
    {
      id: 2,
      title: 'Admin Panel',
      icon: RiQuestionLine,
      children: [],
      visible: isAccessible('Admin Panel'),
      onClick: adminOpen,
      disabled: false,
    },
    // {
    //   id: 3,
    //   title: 'Support',
    //   icon: BiSupport,
    //   children: [],
    //   visible: isAccessible('Support'),
    //   link: PROTECTED_ROUTES.Support.path,
    //   disabled: false,
    // },
  ];

  const location = useLocation();
  const { pathname } = location;
  const [show, setShow] = useState(false);
  const showClass = show ? 'show' : '';

  const onCollapse = () => setShow(!show);

  useEffect(() => {
    // Apply collapsed class to body for layout adjustments
    if (isCollapsed) {
      document.body.classList.add('sidebar-collapsed');
    } else {
      document.body.classList.remove('sidebar-collapsed');
    }

    return () => {
      document.body.classList.remove('sidebar-collapsed');
    };
  }, [isCollapsed]);

  const CollapsableNavItem = (props) => {
    const { eventKey, title, icon, children = null } = props;
    const defaultKey = pathname.indexOf(eventKey) !== -1 ? eventKey : '';
    return (
      <Accordion as={Nav.Item} defaultActiveKey={defaultKey} className="customAccordin">
        <Accordion.Item eventKey={eventKey}>
          <Accordion.Button
            as={Nav.Link}
            disabled={props.disabled}
            className="d-flex justify-content-between align-items-center"
            title={isCollapsed ? title : ''}
          >
            <span>
              <span className={`sidebar-icon`}>{icon()}</span>
              {!isCollapsed && (
                <span className={`sidebar-text ${props.disabled && 'disabled'}`}>{title}</span>
              )}
            </span>
          </Accordion.Button>
          {!isCollapsed && (
            <Accordion.Body className="multi-level">
              <Nav className="flex-column">{children}</Nav>
            </Accordion.Body>
          )}
        </Accordion.Item>
      </Accordion>
    );
  };

  const NavItem = (props) => {
    const {
      title,
      link,
      external,
      target,
      className,
      icon,
      image,
      badgeText,
      badgeBg = 'secondary',
      badgeColor = 'primary',
      disabled,
      onClick,
    } = props;
    const classNames =
      (badgeText ? 'd-flex justify-content-start align-items-center justify-content-between' : '') +
      className;
    const navItemClassName = link === pathname ? 'active' : '';
    const linkProps = external ? { href: link } : { as: Link, to: link };

    return (
      <>
        <Nav.Item
          className={navItemClassName}
          onClick={() => {
            onClick();
            setShow(false);
          }}
        >
          <Nav.Link
            {...linkProps}
            target={target}
            className={classNames}
            disabled={disabled}
            title={isCollapsed ? title : ''}
          >
            <span>
              {icon ? <span className="sidebar-icon">{icon()}</span> : null}
              {image ? (
                <Image
                  src={image}
                  width={43}
                  height={40}
                  className="sidebar-icon svg-icon"
                  onClick={() => {
                    window.location.href = '/v1/dashboard';
                  }}
                />
              ) : null}

              {!isCollapsed && <span className={`sidebar-text ${disabled && 'disabled'}`}>{title}</span>}
            </span>
            {badgeText ? (
              <Badge pill bg={badgeBg} text={badgeColor} className="badge-md notification-count ms-2">
                {badgeText}
              </Badge>
            ) : null}
          </Nav.Link>
        </Nav.Item>
      </>
    );
  };

  return (
    <>
      {/* <CircularLoader/> */}
      <Navbar expand={false} collapseOnSelect variant="dark" className="navbar-theme-primary px-4 d-md-none">
        <Navbar.Brand className="me-lg-5" as={Link} to={PROTECTED_ROUTES.Dashboard.path}>
          <Image src={Logo} width={154} height={36} className="navbar-brand-light" />
        </Navbar.Brand>
        <Navbar.Toggle as={Button} aria-controls="main-navbar" onClick={onCollapse}>
          <span className="navbar-toggler-icon" />
        </Navbar.Toggle>
      </Navbar>
      <CSSTransition timeout={300} in={show} classNames="sidebar-transition">
        <SimpleBar
          className={`collapse ${showClass} sidebar d-md-block bg-primary text-white ${isCollapsed ? 'sidebar-collapsed' : ''}`}
        >
          <div className="sidebar-inner">
            <div className="user-card d-flex d-md-none align-items-center justify-content-between justify-content-md-center pb-2 pt-2">
              <div className="d-flex align-items-center ms-3">
                <div className="user-avatar lg-avatar me-4">
                  <div
                    className="avatar-placeholder bg-light rounded-circle d-flex align-items-center justify-content-center"
                    style={{ minWidth: '48px', minHeight: '48px' }}
                  >
                    <span className="text-primary fw-bold fs-5">
                      {userName()?.charAt(0)?.toUpperCase() || 'U'}
                    </span>
                  </div>
                </div>
                {!isCollapsed && (
                  <div className="d-block">
                    <h6 className="mb-1 fw-semibold text-white">Hi, {userName()}</h6>
                    <Button
                      as={Link}
                      variant="outline-light"
                      size="sm"
                      to={PUBLIC_ROUTES.SignIn.path}
                      className="text-white border-light hover-bg-primary hover-text-black transition-all duration-200 ease-in-out shadow-sm cursor-pointer"
                      style={{
                        fontSize: '0.75rem',
                        padding: '0.375rem 0.875rem',
                        borderRadius: '0.5rem',
                        fontWeight: '500',
                        letterSpacing: '0.025em',
                        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                        borderWidth: '1.5px',
                      }}
                    >
                      <FaSignOutAlt className="me-1" style={{ fontSize: '0.7rem' }} />
                      Sign Out
                    </Button>
                  </div>
                )}
              </div>
              <Nav.Link className="collapse-close d-md-none" onClick={onCollapse}>
                <FaTimes />
              </Nav.Link>
            </div>
            <Nav className="flex-column pt-3 pt-md-0">
              <div className={`d-flex align-items-center ${isCollapsed ? 'flex-column' : ''}`}>
                <NavItem
                  className="p-3 sidebar-logo"
                  // title="Volt React"
                  // link={PROTECTED_ROUTES.Presentation.path}
                  image={Logo}
                />
              </div>
              {data
                .filter((eachItem) => eachItem?.visible)
                .map((eachItem, i) =>
                  'eventKey' in eachItem && eachItem.visible && eachItem.children.length ? (
                    <CollapsableNavItem
                      key={eachItem.eventKey}
                      eventKey={eachItem.eventKey}
                      title={eachItem.title}
                      icon={eachItem.icon}
                      disabled={eachItem.disabled}
                    >
                      {eachItem.children
                        .filter((eachSubItem, i) => eachSubItem.visible)
                        .map((eachSubItem) => (
                          <NavItem
                            key={eachSubItem.id}
                            id={eachSubItem.id}
                            title={eachSubItem.title}
                            link={eachSubItem.link}
                          />
                        ))}
                    </CollapsableNavItem>
                  ) : (
                    <NavItem
                      key={eachItem.id}
                      title={eachItem.title}
                      link={eachItem.link}
                      icon={eachItem.icon}
                      target={eachItem?.target ? eachItem.target : null}
                      disabled={eachItem.disabled}
                      onClick={eachItem.onClick}
                    />
                  ),
                )}
              <Dropdown.Divider className="my-3 mt-6 border-stroke" />
              {data2
                .filter((eachItem) => eachItem.visible)
                .map(
                  (eachItem) =>
                    eachItem.visible && (
                      <NavItem
                        key={eachItem.id}
                        title={eachItem.title}
                        link={eachItem.link}
                        icon={eachItem.icon}
                        disabled={eachItem.disabled}
                        onClick={eachItem.onClick}
                      />
                    ),
                )}
              {/* <Nav.Link
                className="collapse-toggle me-2"
                onClick={onToggleCollapse}
                title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
              >
                <RiBarChartHorizontalLine />
              </Nav.Link> */}
            </Nav>
          </div>
        </SimpleBar>
      </CSSTransition>
    </>
  );
};

export default Sidebar;
