import axios from 'axios';
import { useFormik } from 'formik';
import { memo } from 'react';
import { default as toast } from 'react-hot-toast';
import { RiEyeLine, RiEyeOffLine } from 'react-icons/ri';
import { Link } from 'react-router-dom';
import { default as ga } from '../../components/Analytics/gaInit';
import { default as CustomInput } from '../../components/CustomInput/CustomInput';
import { default as StyledButton } from '../../components/StyledButton/StyledButton';
import { FlexViewRow } from '../../components/StyledComponents/FlexViewRow';
import { StyledCard } from '../../components/StyledComponents/StyledCard';
import { CardHeader } from '../../components/StyledComponents/StyledHeader';
import { SignInSchema, SignInSchemaType } from '../../data/ValidationSchemas';
import { PUBLIC_ROUTES } from '../../AppRoutes';
import { nestService } from '../../utils/api/axios';
import './SignIn.scss';

const IconEyeComponent = memo(({ showPwd, onShowPwdChange }: IIconEyeComponentProps) => {
  const Icon = showPwd ? RiEyeOffLine : RiEyeLine;
  return <Icon onClick={onShowPwdChange} style={{ width: 16, height: 16, color: '#5F6264' }} />;
});

const LoginForm = ({
  handleKeyDown,
  onShowPwdChange,
  showPwd,
  setShowOtpPage,
  setLoginSessionToken,
  setMaskedPhoneNo,
  setEmail,
}: ILoginFormProps) => {
  const handleSendOtp = async (values: SignInSchemaType) => {
    try {
      const payload = {
        email: values.email,
        password: values.password,
      };
      const response = await nestService.post('/auth/login/email', payload);
      setLoginSessionToken(response.data?.data?.token);
      setMaskedPhoneNo(response.data?.data?.phoneNo);
      setEmail(values.email);
      setShowOtpPage(true);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || 'Something went wrong. Please try again later');
      } else if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Something went wrong. Please try again later');
      }
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    validationSchema: SignInSchema,
    validateOnMount: true,
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: handleSendOtp,
  });

  return (
    <StyledCard className="styledCard align-justify-center padding-40 mt-4">
      <CardHeader className="font-semibold-600-20-24 color-646363 m-0 mb-40" style={{ color: "#161f41", fontSize: "1.2rem" }}>FleetOS</CardHeader>
      <CustomInput
        className="mb-32"
        labelClassName="font-reg-400-14-17 color-262728"
        label="Email"
        name="email"
        required={false}
        formikHandler={formik}
        value={formik.values.email}
        onChange={formik.handleChange('email')}
        onBlur={formik.handleBlur('email')}
        onKeyDown={(event) => handleKeyDown(event, formik)}
      />
      <CustomInput
        labelClassName="font-reg-400-14-17 color-262728"
        type={showPwd ? 'text' : 'password'}
        className="mb-2"
        label="Password"
        name="password"
        formikHandler={formik}
        value={formik.values.password}
        onChange={formik.handleChange('password')}
        onBlur={formik.handleBlur('password')}
        onKeyDown={(event) => handleKeyDown(event, formik)}
        rightIcon={() => <IconEyeComponent showPwd={showPwd} onShowPwdChange={onShowPwdChange} />}
        required={false}
      />
      <FlexViewRow className="full-width gap-2 justify-end">
        <Link to={PUBLIC_ROUTES.ForgotPassword.path}>
          <StyledButton className={`primary-btn no-outline font-reg-400-14-17`} title={'Forgot password ?'} />
        </Link>
      </FlexViewRow>

      <FlexViewRow className="full-width justify-content-center">
        <StyledButton
          style={{
            width: '100%',
            marginTop: '2.5rem',
            marginBottom: '2rem',
          }}
          loading={formik.isSubmitting}
          disabled={!formik.isValid}
          onClick={() => {
            formik.handleSubmit();
            ga.trackGoogleAnalyticsEvent('Button', 'LoginPage_Verify_User', 'LoginPage_Verify_User', {
              email: formik.values.email,
            });
          }}
          className={`primary-btn font-reg-400-14-17 p-3 full-width`}
          title={'Verify User'}
        />
      </FlexViewRow>
    </StyledCard>
  );
};

export default LoginForm;

interface ILoginFormProps {
  handleKeyDown: (event: any, formik: any) => void;
  onShowPwdChange: () => void;
  showPwd: boolean;
  setShowOtpPage: (showOtpPage: boolean) => void;
  setLoginSessionToken: (loginSessionToken: string) => void;
  setMaskedPhoneNo: (maskedPhoneNo: string) => void;
  setEmail: (email: string) => void;
}

interface IIconEyeComponentProps {
  showPwd: boolean;
  onShowPwdChange: () => void;
}
