import BreadCrumbs from "../BreadCrumbs/BreadCrumbs";
import BreadCrumbsExtend from "../BreadCrumbs/BreadCrumbsExtend";
import StyledButton from "../StyledButton/StyledButton";
import "./PageHeader.scss";

type Button = React.ComponentProps<typeof StyledButton>;

type Props = {
  // buttonTitle?: string;
  className?: string;
  hideFirst?:boolean;
  idTitle?:string;
  // buttonClass?: string;
  buttonList?: Button[];
};

const PageHeader = ({
  className,
  buttonList,
  hideFirst,
  idTitle
}: // buttonTitle,
// buttonTitle2,
// buttonClass,
// onButtonClick,
Props) => {
  return (
    <div className={`pageHeader ${className ?? ""}`}>
      {hideFirst ? (
        <BreadCrumbsExtend idTitle={idTitle}/>
      ) : (
        <BreadCrumbs idTitle={idTitle}/>
      )}
      

      {buttonList?.length ? (
        <div className="pagebutton-align">
          {buttonList.map((eachItem) => (
            <StyledButton
            leftIcon={eachItem.leftIcon}
              rightIcon={eachItem.rightIcon}
              onClick={eachItem.onClick}
              className={`primary-btn topButton ${eachItem.className ?? ""}`}
              title={eachItem.title}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default PageHeader;
