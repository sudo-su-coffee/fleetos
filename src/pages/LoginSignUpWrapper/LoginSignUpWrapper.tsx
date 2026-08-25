import LogoBlack from "../../assets/img/LogoBlack.svg";
import SignInLeft from "../../assets/img/SignInLeft.svg";
import SignInRight from "../../assets/img/SignInRight.png";
import {
  FlexViewCol,
  FlexViewRow,
} from "../../components/StyledComponents/FlexViewRow";
import { PageWrapper } from "../../components/StyledComponents/PageWrapper";
import "./LoginSignUpWrapper.scss";
type Props = {
  component: (props: any) => any;
};

const LoginSignUpWrapper = ({ component: Component }: Props) => {
  return (
    <PageWrapper style={{ height: "100vh", paddingTop: "3rem" }}>
      <FlexViewRow
        className="full-width"
        style={{
          height: "100%",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <FlexViewCol
          className="full-width"
          style={{
            height: "100%",
            justifyContent: "flex-end",
            alignItems: "flex-start",
          }}
        >
          <img src={SignInLeft} alt="Logo" style={{ marginLeft: 8 }} />
        </FlexViewCol>
        <FlexViewCol className="full-width">
          <img src={LogoBlack} alt="Logo" />
          <Component />
        </FlexViewCol>
        <FlexViewCol
          className="full-width"
          style={{
            height: "100%",
            justifyContent: "flex-end",
            alignItems: "center",
            marginLeft: "9px",
          }}
        >
          <img src={SignInRight} alt="Logo" height={350} width={"auto"} />
        </FlexViewCol>
      </FlexViewRow>
    </PageWrapper>
  );
};

export default LoginSignUpWrapper;
