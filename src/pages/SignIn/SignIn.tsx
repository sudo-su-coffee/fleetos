import { FormikProps } from 'formik';
import { lazy, Suspense, useCallback, useState } from 'react';
import './SignIn.scss';

const LoginForm = lazy(() => import('./LoginForm'));
const VerifyOtpForm = lazy(() => import('./VerifyOtpForm'));

const SignIn = () => {
  /** States */
  const [showPwd, setShowPwd] = useState(false);
  const [showOtpPage, setShowOtpPage] = useState(false);
  const [email, setEmail] = useState('');
  const [loginSessionToken, setLoginSessionToken] = useState('');
  const [maskedPhoneNo, setMaskedPhoneNo] = useState('');

  /**
   * @description
   * Handles the password visibility change.
   *
   * @author Nikhil Thakur
   */
  const onShowPwdChange = useCallback(() => setShowPwd((state) => !state), []);

  /**
   * Handles the keydown event and triggers form submission if the Enter key is pressed.
   *
   * @param {React.KeyboardEvent} event - The keydown event object.
   * @param {FormikProps<any>} formik - The formik instance
   * @return {void} This function does not return anything.
   */
  const handleKeyDown = useCallback((event: React.KeyboardEvent, formik: FormikProps<any>): void => {
    if (event.key === 'Enter') {
      event.preventDefault();
      formik?.handleSubmit?.();
    }
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {!showOtpPage ? (
        <LoginForm
          handleKeyDown={handleKeyDown}
          onShowPwdChange={onShowPwdChange}
          showPwd={showPwd}
          setShowOtpPage={setShowOtpPage}
          setLoginSessionToken={setLoginSessionToken}
          setMaskedPhoneNo={setMaskedPhoneNo}
          setEmail={setEmail}
        />
      ) : (
        <VerifyOtpForm
          email={email}
          handleKeyDown={handleKeyDown}
          maskedPhoneNo={maskedPhoneNo}
          loginSessionToken={loginSessionToken}
        />
      )}
    </Suspense>
  );
};

export default SignIn;
