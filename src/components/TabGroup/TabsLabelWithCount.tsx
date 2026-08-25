import { memo } from 'react';
import { AiOutlineLoading } from 'react-icons/ai';

interface TabsLabelWithCountProps {
  label: string;
  count?: number | string;
  loading?: boolean;
}

const TabsLabelWithCount = memo(function TabsLabelWithCount({
  label,
  count,
  loading = false,
}: TabsLabelWithCountProps) {
  const shouldShowCount = count !== undefined && count !== null && count !== '';

  return (
    <div>
      <span>{label}</span>
      {(shouldShowCount || loading) && (
        <span style={styles.countBadge} className="ml-2">
          {loading ? (
            <span
              style={{
                display: 'inline-block',
                animation: 'spin 1s linear infinite',
                verticalAlign: 'middle',
              }}
            >
              <AiOutlineLoading />
            </span>
          ) : (
            count
          )}
        </span>
      )}
    </div>
  );
});

TabsLabelWithCount.displayName = 'TabsLabelWithCount';

export default TabsLabelWithCount;

export const styles = {
  countBadge: {
    width: '27px',
    height: '20px',
    minHeight: '20px',
    maxHeight: '24px',
    borderRadius: '4px',
    padding: '2px 6px',
    backgroundColor: '#21409A1A',
    color: '#21409A',
    fontFamily: 'Inter',
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '16px',
    marginLeft: '10px',
  },
} as const;
