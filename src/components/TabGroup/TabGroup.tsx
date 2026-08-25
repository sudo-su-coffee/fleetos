import React, { useEffect, useCallback, memo, useMemo } from 'react';
import { Box, Typography, Tabs, Tab } from '@mui/material';
import './TabGroup.scss';
import TabsLabelWithCount from './TabsLabelWithCount';

export type Item = {
  tabTitle: string;
  component: React.ComponentType;
  disable?: boolean;
  hasPermissionToHide?: boolean;
  count?: number | string;
  isLoading?: boolean
};

type Props = {
  activeValue?: number;
  items: Item[];
  tabGroupClassName?: string;
  func?: (value?: string) => void;
};

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = memo(function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  if (value !== index) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`simple-tabpanel-${index}`}
      className="tabpanel"
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      <Box sx={{ pt: 4 }}>
        <Typography component="div">{children}</Typography>
      </Box>
    </div>
  );
});

TabPanel.displayName = 'TabPanel';

const TabGroup = ({ activeValue, items, tabGroupClassName, func }: Props) => {
  const [value, setValue] = React.useState<number>(activeValue ?? 0);

  const handleChange = useCallback(
    (event: React.SyntheticEvent, newValue: number) => {
      if (newValue === value) return;

      try {
        setValue(newValue);
        
        // Get tab title from items array instead of DOM textContent for reliability
        const selectedItem = items[newValue];
        if (selectedItem?.tabTitle) {
          func?.(selectedItem.tabTitle);
        }
      } catch (error) {
        console.error('Error in handleChange:', error);
      }
    },
    [func, items, value],
  );

  useEffect(() => {
    setValue(activeValue ?? 0);
  }, [activeValue]);

  // Memoize tab styles to prevent re-creation on every render
  const tabStyles = useMemo(
    () => ({
      '& .MuiTabs-indicator': {
        backgroundColor: '#21409A',
        height: '4px',
      },
      '& .MuiTabs-flexContainer': {
        borderBottom: '1px solid #E0E0E0',
      },
      '& .MuiTab-root': {
        textTransform: 'none',
        minWidth: 'auto',
        padding: '8px 16px',
        fontWeight: 400,
        color: '#333333',
        fontFamily: 'Inter',
        '&.Mui-selected': {
          color: '#1A1A1A',
        },
      },
      '& .MuiTabs-scrollButtons': {
        color: '#1A1A1A',
      },
    }),
    [],
  );

  return (
    <div className="tabs-parent">
      <Tabs
        className={`tabClass mt-4 ${tabGroupClassName ?? ''}`}
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label="scrollable tabs"
        sx={tabStyles}
      >
        {items.map((eachItem, index) => (
          <Tab
            key={`${eachItem.tabTitle}-${index}`}
            label={<TabsLabelWithCount label={eachItem.tabTitle} count={eachItem.count as number} loading={eachItem.isLoading} />}
            {...a11yProps(index)}
            disabled={eachItem.disable}
            hidden={eachItem.hasPermissionToHide}
          />
        ))}
      </Tabs>

      {items.map(({ component: Component }, index) => (
        <TabPanel key={`panel-${index}`} value={value} index={index}>
          <Component />
        </TabPanel>
      ))}
    </div>
  );
};

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default memo(TabGroup);
