import { Button, Container, Dropdown, Nav, Navbar } from '@themesberg/react-bootstrap';
import { FaPhone, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';
import { FiSidebar } from 'react-icons/fi';
import { RiBarChartHorizontalLine } from 'react-icons/ri';
import { useNavigate } from 'react-router-dom';
import AvatarLink from '../assets/img/Avatar.svg';
import { useAuth } from '../hooks/useAuth';
import { usePermissions } from '../hooks/usePermissions';
import { useAppDispatch, useAppSelector } from '../hooks/redux-hooks';
import { PROTECTED_ROUTES } from '../AppRoutes';
import { toggleSidebar } from '../utils/redux/slices/sidebar';
import { useGATracking } from '../hooks/useGATracking';
import './Navbar.scss';

const NavBar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const { isAccessible } = usePermissions();
  const dispatch = useAppDispatch();
  const isCollapsed = useAppSelector((state) => state.sidebar.isCollapsed);
  const { trackButtonClick, trackCustomEvent } = useGATracking();

  const dropdownItemStyle = {
    color: '#000',
    width: '100%',
    wordBreak: 'break-word',
    whiteSpace: 'normal',
    lineHeight: '1.4',
  };

  const handleFleetGPTClick = () => {
    trackButtonClick('fleet-ai-button', { location: 'navbar' });
    navigate(PROTECTED_ROUTES.FleetGPT.path);
  };

  const handleToggleSidebar = () => {
    trackButtonClick('sidebar-toggle', { isCollapsed: !isCollapsed });
    dispatch(toggleSidebar());
  };

  const handleLogout = () => {
    trackCustomEvent('user_logout', { user_email: user?.email });
    logout();
  };

  return (
    <Navbar variant="dark" expanded className="ps-2 pe-4 pb-2 pt-2 bg-white">
      <Container fluid className="px-0">
        <div className="d-flex justify-content-between align-items-center w-100">
          <button className="sidebar-toggle-btn" onClick={handleToggleSidebar}>
            <FiSidebar />
          </button>
          <div className="d-flex align-items-center justify-content-end gap-3">
            {isAccessible('FleetGPT') && user?.email === 'superadmin@alt-mobility.com' && (
              <Button onClick={handleFleetGPTClick} className="fleet-gpt-button me-auto">
                <span>Fleet AI</span>
              </Button>
            )}
            <Nav className="align-items-center">
              <Dropdown as={Nav.Item}>
                <Dropdown.Toggle as={Nav.Link} className="pt-1 px-0">
                  <div className="media d-flex align-items-center">
                    <img src={AvatarLink} alt="avatar-icon" style={{ width: '32px', height: '32px' }} />
                    <div className="media-body ms-2 align-items-center d-none d-lg-block">
                      <span className="mb-0 font-small fw-bold" style={{ color: '#212529' }}>
                        {user?.email || 'User'}
                      </span>
                    </div>
                  </div>
                </Dropdown.Toggle>
                <Dropdown.Menu
                  className="user-dropdown dropdown-menu-right mt-2"
                  style={{
                    minWidth: '320px',
                    maxWidth: '400px',
                    backgroundColor: '#fff',
                    padding: '8px 0',
                    width: 'auto',
                  }}
                >
                  <div className="px-3 py-2">
                    <div className="d-flex align-items-start mb-3">
                      <FaUserCircle className="me-2 text-primary flex-shrink-0 mt-1" size={16} />
                      <span className="fw-bold" style={dropdownItemStyle}>
                        {user?.email || 'No email'}
                      </span>
                    </div>
                    <div className="d-flex align-items-start mb-3">
                      <FaPhone className="me-2 text-primary flex-shrink-0 mt-1" size={16} />
                      <span style={dropdownItemStyle}>{user?.phone_no || 'No phone'}</span>
                    </div>
                    {user?.designation && (
                      <div className="d-flex align-items-start mb-3">
                        <FaUserCircle className="me-2 text-primary flex-shrink-0 mt-1" size={16} />
                        <span style={dropdownItemStyle}>{user.designation}</span>
                      </div>
                    )}
                  </div>

                  <Dropdown.Divider />

                  <Dropdown.Item className="fw-bold px-3" onClick={handleLogout} style={{ color: '#dc3545' }}>
                    <FaSignOutAlt className="me-2" /> Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
          </div>
        </div>
      </Container>
    </Navbar>
  );
};

export default NavBar;
