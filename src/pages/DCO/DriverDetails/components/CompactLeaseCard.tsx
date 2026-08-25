import React from 'react';
import BusinessIcon from '@mui/icons-material/Business';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import moment from 'moment';
import LinearProgressBar from './LinearProgressBar';
import { numberWithCommas } from '../../../../utils/common.functions';
import './CompactLeaseCard.scss';

interface CompactLeaseCardProps {
  driverLease: any;
}

const CompactLeaseCard: React.FC<CompactLeaseCardProps> = ({ driverLease }) => {
  const calculateWeeksLeft = (installmentCount: number, paidInstallment: number) => {
    return installmentCount - paidInstallment;
  };

  const hasLeaseData = driverLease && typeof driverLease?.paid_amount !== 'undefined';

  if (!hasLeaseData) {
    return (
      <div className="compact-lease-card">
        <h3 className="compact-card-title">LEASE DETAILS</h3>
        <div className="no-lease-compact">
          <BusinessIcon sx={{ fontSize: 28 }} />
          <p>No lease information available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="compact-lease-card">
      <h3 className="compact-card-title">LEASE DETAILS</h3>
      
      <div className="lease-progress-compact">
        <div className="weeks-left-header">
          <span className="weeks-left-value">
            {driverLease?.installment_count !== null && driverLease?.paid_installment !== null 
              ? calculateWeeksLeft(driverLease?.installment_count, driverLease?.paid_installment)
              : '--'}
          </span>
          <span className="weeks-left-label">weeks left</span>
        </div>
        <LinearProgressBar 
          progress={driverLease?.paid_installment} 
          maxValue={driverLease?.installment_count} 
        />
      </div>

      <div className="lease-payment-compact">
        <div className="payment-stat">
          <div className="payment-percentage-compact">
            {driverLease?.paid_till_date_percentage ?? 0}%
          </div>
          <div className="payment-label-compact">Paid Till Date</div>
        </div>
        {driverLease?.due_next && (
          <div className="due-next-compact">
            <span className="due-label">Due Next</span>
            <span className="due-value">{driverLease.due_next}</span>
          </div>
        )}
      </div>

      <div className="lease-dates-compact">
        <div className="lease-date-item-compact">
          <CalendarTodayIcon sx={{ fontSize: 10 }} />
          <div>
            <div className="lease-date-label-compact">Start Date</div>
            <div className="lease-date-value-compact">
              {driverLease?.lease_start_date && driverLease?.lease_start_date !== '' 
                ? moment(driverLease?.lease_start_date).format('DD MMM YY')
                : '--'}
            </div>
          </div>
        </div>
        <div className="lease-date-item-compact">
          <CalendarTodayIcon sx={{ fontSize: 10 }} />
          <div>
            <div className="lease-date-label-compact">End Date</div>
            <div className="lease-date-value-compact">
              {driverLease?.lease_end_date && driverLease?.lease_end_date !== '' 
                ? moment(driverLease?.lease_end_date).format('DD MMM YY')
                : '--'}
            </div>
          </div>
        </div>
      </div>

      <div className="lease-amounts-compact">
        <div className="amount-row-compact">
          <span className="amount-label-compact">Amount Paid</span>
          <span className="amount-value-compact">
            ₹{driverLease?.paid_amount !== null 
              ? numberWithCommas((Number(driverLease?.paid_amount) / 100))
              : '--'}
          </span>
        </div>
        <div className="amount-row-compact">
          <span className="amount-label-compact">Outstanding</span>
          <span className="amount-value-compact outstanding">
            ₹{driverLease?.outstanding_amount !== null 
              ? numberWithCommas(Number(driverLease?.outstanding_amount) / 100)
              : '--'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CompactLeaseCard;
