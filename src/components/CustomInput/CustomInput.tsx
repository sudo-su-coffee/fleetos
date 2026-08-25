import React, { ReactNode, useRef } from "react";
import { useGATracking } from "../../hooks/useGATracking";
import "./CustomInput.scss";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  name: string;
  value: string | number | readonly string[] | undefined;
  leftIcon?: () => ReactNode;
  rightIcon?: () => ReactNode;
  leftUnit?: string;
  rightUnit?: string;
  iconRight?: JSX.Element;
  touched?: boolean;
  inputClassName?: string;
  error?: any;
  info?: string | null;
  required?: boolean;
  handleBlur?: React.FocusEventHandler<HTMLInputElement>;
  handleChange?: React.ChangeEventHandler<HTMLInputElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  className?: string;
  labelClassName?: string;
  formikHandler?: any;
  infoTextClassName?: string;
  trackingName?: string;
  trackOnFocus?: boolean;
  trackOnChange?: boolean;
};

/**
 *
 *
 * @param {string} label :- Title of the Input field
 * @param {string} name :- variable name of the input field. in which it will be returned.
 * @param value :- Value of the types input.
 * @param {boolean} touched :- Whether the field has been touched or not.
 * @param {string | null} error :- Error message to display.
 * @param {string} info :- Meta data / Information about the input field.
 * @param {function} handleBlur :- Function to handle blue event for the input
 * @param {function} handleChange :- Function to handle input change event
 * @return {*}
 */
function CustomInput(props: Props) {
  const {
    className,
    required,
    name,
    labelClassName,
    label,
    leftIcon,
    handleBlur,
    handleChange,
    onKeyDown,
    error,
    touched,
    leftUnit,
    inputClassName,
    rightUnit,
    formikHandler = {},
    info,
    rightIcon,
    iconRight,
    value,
    infoTextClassName,
    trackingName,
    trackOnFocus = true,
    trackOnChange = false,
    ...inputProps
  } = props;
  
  const { trackFormField } = useGATracking();
  const hasTrackedFocus = useRef(false);
  
  let errorInfo =
    formikHandler &&
    formikHandler.touched &&
    formikHandler.errors &&
    formikHandler.touched[name] &&
    formikHandler?.errors[name];
  
  const handleTrackedFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    if (trackOnFocus && !hasTrackedFocus.current) {
      trackFormField(
        trackingName || name,
        inputProps.type || 'text',
        'focus',
        { label, required }
      );
      hasTrackedFocus.current = true;
    }
    if (handleBlur) {
      handleBlur(e);
    }
  };
  
  const handleTrackedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (trackOnChange) {
      trackFormField(
        trackingName || name,
        inputProps.type || 'text',
        'change',
        { label, required, valueLength: e.target.value?.length || 0 }
      );
    }
    if (handleChange) {
      handleChange(e);
    }
  };

  return (
    <div className={`mainDiv ${className ?? ""}`}>
      {label ? (
        <div className="labelDiv">
          <p
            id={`${name}_label`}
            className={`font-reg-400-14-17  labelTitle ${labelClassName ?? ""}`}
          >
            {label}{" "}
            <label className="required" id={`${name}_required`}>
              {required && "*"}
            </label>
          </p>
        </div>
      ) : null}
      <div
        className={`inputDiv ${
          rightUnit && "inputField-border bg-white rounded-0"
        } `}
      >
        {leftIcon && <div className="leftIconDiv">{leftIcon()}</div>}
        {leftUnit && <p className="leftUnitP">{leftUnit}</p>}
        <div className="mainInputDiv ">
          <input
            type={"text"}
            className={`inputClass ${rightIcon ? "rightIcon" : ""} ${
              leftIcon ? "leftIcon" : ""
            } ${errorInfo ? "error" : ""} ${inputClassName}`}
            autoComplete="none"
            id={name}
            name={name}
            onFocus={handleTrackedFocus}
            onChange={handleTrackedChange}
            onKeyDown={onKeyDown || (() => {})}
            value={value}
            {...inputProps}
          />
        </div>
        {rightUnit && <p className="rightUnitP ">{rightUnit}</p>}
        {rightIcon && <div className="rightIconDiv">{rightIcon()}</div>}
        {iconRight && <div className="rightIconDiv">{iconRight}</div>}
      </div>
      {(info || errorInfo) && (
        <div className="infoErrorDiv">
          {errorInfo && (
            <p className="errorText">{formikHandler.errors[name]}</p>
          )}
          {info && (
            <p className={`infoText ${infoTextClassName ?? ""}`}>{info}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default CustomInput;
