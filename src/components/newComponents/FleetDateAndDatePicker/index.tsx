import React, { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import { DateRangePicker } from 'rsuite';
import ChevronLeft from './assets/chevron-left.svg';
import ChevronRight from './assets/chevron-right.svg';
import Calendar from './assets/calendar.svg';
import { isEmpty } from '../../../utils/common.functions';
import { DateRange } from 'rsuite/esm/DateRangePicker/types';
import './style.scss';

const FleetDateAndDatePicker = (props: {
  startDateValue: Date | null;
  endDateValue?: Date | null;
  handleFilterChange: (filter: { startDate: string; endDate: string }) => void;
  useMonthRange?: boolean;
  borderRadius?: string;
  nextDay?: boolean;
  selectSingleDate?: boolean;
  isActive?:boolean
  maxHeight?:string;
  futureMonth?: boolean;
  showPresets?: boolean;
  placement?: 'bottomStart' | 'bottomEnd' | 'topStart' | 'topEnd';
}) => {
  const {
    startDateValue,
    endDateValue,
    handleFilterChange,
    useMonthRange,
    borderRadius,
    nextDay = true,
    selectSingleDate = false,
    isActive=true,
    maxHeight='46px',
    futureMonth = false,
    showPresets = false,
    placement = 'bottomStart'
  } = props;

  const todayRef = useRef(new Date());
  const today = todayRef.current;
  const twoDaysAgo = moment(today).subtract(1, 'days').toDate();
  const sixMonthsAgo = moment(today).subtract(6, 'month').toDate();
  // Allow full 3 months ahead (end of the 3rd month)
  const threeMonthsAhead = moment(today).add(3, 'months').endOf('month').toDate();

  // internal state as ISO strings
  const [startDate, setStartDate] = useState(
    useMonthRange
      ? moment(twoDaysAgo).format('YYYY-MM-DD')
      : startDateValue
      ? moment(startDateValue).format('YYYY-MM-DD')
      : moment(today).format('YYYY-MM-DD'),
  );

  const [endDate, setEndDate] = useState<string | null>(
    useMonthRange
      ? moment(today).format('YYYY-MM-DD')
      : endDateValue
      ? moment(endDateValue).format('YYYY-MM-DD')
      : null,
  );

  const [showDateRangePicker, setShowDateRangePicker] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // ✅ sync from props → local state (NO callback here)
  useEffect(() => {
    if (startDateValue) {
      setStartDate(moment(startDateValue).format('YYYY-MM-DD'));
    } else if (!useMonthRange) {
      setStartDate(moment(today).format('YYYY-MM-DD'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDateValue, useMonthRange]);

  useEffect(() => {
    if (endDateValue) {
      setEndDate(moment(endDateValue).format('YYYY-MM-DD'));
    } else {
      setEndDate(useMonthRange ? moment(today).format('YYYY-MM-DD') : null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endDateValue, useMonthRange]);

  const emitChange = (newStart: string, newEnd: string) => {
    handleFilterChange({
      startDate: newStart,
      endDate: newEnd,
    });
  };

  const isToday = () => {
    return new Date(startDate)?.toDateString() === today?.toDateString();
  };

  const getPreviousDay = (date: string) => {
    if (!isEmpty(endDate)) {
      const tempDate = new Date(date);
      tempDate.setDate(tempDate.getDate() - 1);
      if (!useMonthRange || tempDate >= sixMonthsAgo) {
        const nextStart = moment(tempDate).format('YYYY-MM-DD');
        const nextEnd = endDate || nextStart;
        setStartDate(nextStart);
        emitChange(nextStart, nextEnd);
      }
    }
  };

  const getNextDay = (date: string) => {
    if (!isEmpty(endDate)) {
      const tempDate = new Date(date);
      tempDate.setDate(tempDate.getDate() + 1);
      if (!useMonthRange || tempDate <= today) {
        const nextStart = moment(tempDate).format('YYYY-MM-DD');
        const nextEnd = endDate || nextStart;
        setStartDate(nextStart);
        emitChange(nextStart, nextEnd);
      }
    }
  };

  const handleDateRangeChange = (value: DateRange | null) => {
    if (value) {
      const [start, rawEnd] = value;
      if (!start) return;

      const end = selectSingleDate || !rawEnd ? start : rawEnd;

      const maxDate = futureMonth ? threeMonthsAhead : today;
      if (!useMonthRange || (start >= sixMonthsAgo && end <= maxDate)) {
        const nextStart = moment(start).format('YYYY-MM-DD');
        const nextEnd = moment(end).format('YYYY-MM-DD');
        setStartDate(nextStart);
        setEndDate(nextEnd);
        emitChange(nextStart, nextEnd);
      }
    }
    setShowDateRangePicker(false);
  };

  const getNextMonthsRanges = () => {
    const ranges = [];
    for (let i = 1; i <= 3; i++) {
      const monthStart = moment(today).add(i, 'months').startOf('month').toDate();
      const monthEnd = moment(today).add(i, 'months').endOf('month').toDate();
      const monthLabel = moment(today).add(i, 'months').format('MMMM');
      
      ranges.push({
        label: monthLabel,
        value: [monthStart, monthEnd] as DateRange,
      });
    }
    return ranges;
  };

  const predefinedRanges = showPresets ? [
    {
      label: 'Today',
      value: [today, today] as DateRange,
    },
    {
      label: 'Yesterday',
      value: [moment(today).subtract(1, 'days').toDate(), moment(today).subtract(1, 'days').toDate()] as DateRange,
    },
    {
      label: 'Last 7 Days',
      value: [moment(today).subtract(6, 'days').toDate(), today] as DateRange,
    },
    ...(futureMonth ? getNextMonthsRanges() : []),
  ] : undefined;

  const handleClickOutside = (event: MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
      setShowDateRangePicker(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const stopPropagation = (event: React.MouseEvent) => {
    event.stopPropagation();
  };

  const pickerValue: DateRange | null = startDate
    ? [new Date(startDate), new Date(endDate || startDate)]
    : null;
    

  return (
    <div
      ref={containerRef}
      className="fleet-date-date-picker-container" 
      style={{ 
        borderRadius: borderRadius, 
        maxHeight: maxHeight,
        height: maxHeight
      }}
    >
      <div className="fleet-date-date-picker-date-section d-flex justify-content-between align-items-center">
        {nextDay && (
          <div
            className="fleet-date-date-picker-chevron-btn"
            onClick={() => getPreviousDay(startDate)}
          >
            <img src={ChevronLeft} alt="chevron-left" />
          </div>
        )}

        <div className={`leet-date-date-picker${!nextDay ? ' mx-2' : ''}`} style={{
               color: !isActive ? '#B2B2B2' : undefined 
        }}>
          {isToday() ? 'Today ' : ''}
          {isEmpty(endDate)
            ? `${moment(startDate).format('D MMM')}`
            : `${moment(startDate).format('D MMM')}${
                !selectSingleDate ? ' - ' + moment(endDate).format('D MMM') : ''
              }`}
        </div>

        {nextDay && (
          <div
            className={`fleet-date-date-picker-chevron-btn ${
              isToday() ? 'fleet-date-date-picker-chevron-btn-disabled' : ''
            }`}
            onClick={() => (isToday() ? void 0 : getNextDay(startDate))}
          >
            <img src={ChevronRight} alt="chevron-right" />
          </div>
        )}

        <div className="fleet-date-range-picker-wrapper">
          <button
            className="fleet-date-range-picker-btn"
            onClick={() => setShowDateRangePicker(!showDateRangePicker)}
            style={{ borderRadius: borderRadius,height:maxHeight ? parseInt(maxHeight.replace('px', '')) - 2 : '46px' }}
          >
            <img src={Calendar} alt="calendar-icon" />
          </button>

          <div onMouseDown={stopPropagation}>
            <DateRangePicker
              className="fleet-date-range-picker"
              placement={placement}
              open={showDateRangePicker}
              preventOverflow
              oneTap={selectSingleDate}
              value={pickerValue}
              onChange={handleDateRangeChange}
              ranges={predefinedRanges}
              shouldDisableDate={(date: Date) => {
                const maxDate = futureMonth ? threeMonthsAhead : today;
                return date > maxDate || (useMonthRange ? date < sixMonthsAgo : false);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FleetDateAndDatePicker;
