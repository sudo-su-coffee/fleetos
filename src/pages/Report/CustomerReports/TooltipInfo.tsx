import React from 'react';
import { RiInformationLine } from 'react-icons/ri';
import { Tooltip } from '@mui/material';

interface TooltipInfoProps {
  tooltipTitle: string;
  ariaLabel?: string;
}

const TooltipInfo: React.FC<TooltipInfoProps> = ({
  tooltipTitle,
  ariaLabel = 'Information about overuse data',
}) => {
  return (
    <Tooltip title={tooltipTitle} arrow placement="top">
      <button
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: '2px',
          borderRadius: '4px',
          color: '#EF4444',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#FEE2E2';
          e.currentTarget.style.color = '#DC2626';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#EF4444';
        }}
        aria-label={ariaLabel}
      >
        <RiInformationLine style={{ fontSize: '16px' }} />
      </button>
    </Tooltip>
  );
};

export default TooltipInfo;
