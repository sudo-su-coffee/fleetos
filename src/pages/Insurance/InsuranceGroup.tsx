import { PageWrapper } from "../../components/StyledComponents/PageWrapper";
import {
  DarkWrapper,
  StyledHeader,
} from "../../components/StyledComponents/StyledHeader";
import TabInsurance from "./InsuranceRenewals/TabInsurance";
import InsuranceClaims from "./InsuranceClaims/InsuranceClaims";
import "./InsuranceGroup.scss";
import InsuranceRenewals from "./InsuranceRenewals/InsuranceRenewals";
import SearchBar from "../../components/SearchBar/SearchBar";
import InsurancePageHeader from "./InsurancePageHeader";
import { PROTECTED_ROUTES } from "../../AppRoutes";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { canShowCsvUploadModal } from "../../utils/redux/InsuranceClaims/insuranceClaimsReducer";
import { InsuranceClaimModal } from "./InsuranceClaims/InsuranceClaimModal";
import { RootState } from "../../utils/redux/store";
type Props = {
  getPermissions: any;
};

const InsuranceGroup = ({ getPermissions }: Props) => {
  const dispatch = useDispatch();
  const canShowModal = useSelector((state: RootState) => state.insuranceClaim.showCsvUploadModal);
  const navigate = useNavigate();
  const accessiblePermissions = getPermissions("Insurance");


  function hasPermission(permissionName: string): boolean {
    return accessiblePermissions.includes(permissionName);
  }
  // const Claim = () => {
  //   navigate("/v1/insurance/raiseNewClaim");
  // };
  function claim() {
    navigate(PROTECTED_ROUTES.RaiseNewInsuranceClaim.path);
  }

  return (
    <PageWrapper>
      <InsuranceClaimModal show={canShowModal} onHide={() => dispatch(canShowCsvUploadModal(false))} />
      <InsurancePageHeader getPermissions={getPermissions} />
      <DarkWrapper>
        <StyledHeader>Insurance</StyledHeader>
        <TabInsurance
          items={hasPermission("Renewal Tab") && hasPermission("Insurance Claim") ?
            [{ tabTitle: "Renewals", component: InsuranceRenewals },
            { tabTitle: "Insurance Claims", component: InsuranceClaims },
            ] : hasPermission("Renewal Tab") ?
              [{ tabTitle: "Renewals", component: InsuranceRenewals },]
              : hasPermission("Insurance Claim") ?
                [{ tabTitle: "Insurance Claims", component: InsuranceClaims },]
                : undefined}
          accessiblePermissions={accessiblePermissions}
        />

      </DarkWrapper>
    </PageWrapper>
  );
};

export default InsuranceGroup;
