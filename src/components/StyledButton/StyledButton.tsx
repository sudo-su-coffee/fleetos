import { Button } from '@themesberg/react-bootstrap';
import React, { CSSProperties, memo } from 'react';
import { InfoText } from '../StyledComponents/StyledHeader';
import { useGATracking } from '../../hooks/useGATracking';
import './StyledButton.scss';
import { ButtonVariant } from '@themesberg/react-bootstrap/lib/esm/types';
type Props = {
  title?: string; // Made optional when loading is true
  className?: string;
  leftIcon?: JSX.Element;
  rightIcon?: JSX.Element;
  text?: string;
  loading?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
  btnStyle?: CSSProperties;
  sx?: CSSProperties; // Add sx prop for Material-UI style compatibility
  btnWrapperClass?: string;
  variant?: ButtonVariant;
  onClick?: (e?: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  'aria-label'?: string;
  loadingText?: string;
  trackingName?: string;
  trackingData?: Record<string, any>;
};

const StyledButton = ({
  title,
  className = '',
  leftIcon,
  rightIcon,
  loading = false,
  text,
  btnWrapperClass = '',
  style,
  disabled,
  variant = 'primary',
  btnStyle,
  sx,
  fullWidth = false,
  onClick,
  type = 'button',
  loadingText,
  'aria-label': ariaLabel,
  trackingName,
  trackingData,
}: Props) => {
  const { trackButtonClick } = useGATracking();
  
  // Merge sx prop with btnStyle, with sx taking precedence
  const mergedButtonStyle = {
    ...btnStyle,
    ...sx,
  };
  
  const handleClick = (e: React.MouseEvent) => {
    // Track button click
    const buttonName = trackingName || title || ariaLabel || 'styled-button';
    trackButtonClick(buttonName, {
      variant,
      className,
      ...trackingData,
    });
    
    // Call original onClick handler with event
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <div className={`StyledButton-parent ${fullWidth ? 'w-100' : ''}`} role="presentation">
      <div className={`StyledButtonDiv ${btnWrapperClass}`} style={style}>
        <Button
          as="button"
          type={type}
          disabled={loading || disabled}
          className={`animate-hover primary-btn ${className} ${
            text ? 'bt-6' : ''
          } ${loading ? 'loading-opacity' : ''}`}
          onClick={handleClick}
          variant={variant}
          style={mergedButtonStyle}
          aria-label={ariaLabel || title}
          aria-busy={loading}
        >
          {loading ? (
            <span>{loadingText || 'Loading...'}</span>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              {leftIcon}
              {title}
              {rightIcon}
            </div>
          )}
        </Button>
        {text && <InfoText>{text}</InfoText>}
      </div>
    </div>
  );
};

export default memo(StyledButton);
