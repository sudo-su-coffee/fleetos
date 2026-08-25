interface StatusStyle {
  bg: string;
  color: string;
  icon?: string;
}

interface StatusStyles {
  [key: string]: StatusStyle;
}

export const vehicleStatusStyles: StatusStyles = {
  unallocated: { bg: '#FFF3E0', color: '#E65100' },
  allocated: { bg: '#E3F2FD', color: '#1565C0' },
  delivered: { bg: '#E8F5E9', color: '#2E7D32' },
  repossessed: { bg: '#FFEBEE', color: '#C62828' },
  'refurbishment-pending': { bg: '#FCE4EC', color: '#AD1457' },
  refurbished: { bg: '#F3E5F5', color: '#6A1B9A' },
  active: { bg: '#E8F5E9', color: '#2E7D32' },
  inactive: { bg: '#FFEBEE', color: '#C62828' },
  maintenance: { bg: '#FFF3E0', color: '#E65100' },
  pending: { bg: '#E3F2FD', color: '#1565C0' },
  recovery: { bg: '#e3f2fd', color: '#1876d2' },
};

export const getStatusStyle = (status: string | undefined | null): StatusStyle => {
  if (!status) {
    return { bg: '#F5F5F5', color: '#757575' };
  }
  return vehicleStatusStyles[status?.toLowerCase()] || { bg: '#F5F5F5', color: '#757575' };
};

export const getStatusBadgeStyle = (status: string | undefined | null): React.CSSProperties => {
  const style = getStatusStyle(status);
  return {
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 500,
    backgroundColor: style.bg,
    color: style.color,
    textTransform: 'capitalize',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
  };
};
