import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import StyledButton from "../../components/StyledButton/StyledButton";
import { Link } from "react-router-dom";
import "./InsuranceGroup.scss";

type Button = React.ComponentProps<typeof StyledButton>;

type Props = {
  // buttonTitle?: string;
  className?: string;
  // buttonClass?: string;
  buttonList?: Button[];
  getPermissions?: any;
};

const InsurancePageHeader = ({ getPermissions, ...props }: Props) => {
  const accessiblePermissions = getPermissions("Insurance");

  function hasPermission(permissionName: string): boolean {
    return accessiblePermissions.includes(permissionName);
  }
  return (
    <div className="InsurancepageHeader">
      <BreadCrumbs />

      {hasPermission("Raise Claim") ? (
        <Link to="/v1/insurance/raiseNewClaim">
          <StyledButton
            className="Insuranceprimary-btn InsurancetopButton width-140"
            title="Raise Claim"
          />
        </Link>
      ) : (
        ""
      )}
    </div>
  );
};

export default InsurancePageHeader;
