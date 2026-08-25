import { Image } from '@themesberg/react-bootstrap';
import companyLogo from '../assets/img/LogoBlack.svg';

type Props = {
  show: boolean;
};

const Preloader = (props: Props): JSX.Element => {
  const { show } = props;

  return (
    <div
      className={`preloader bg-soft flex-column justify-content-center align-items-center ${
        show ? '' : 'show'
      }`}
    >
      {/* animate__animated animate__jackInTheBox */}
      <Image className="loader-element" src={companyLogo} height={80} width={80} />
    </div>
  );
};

export default Preloader;
