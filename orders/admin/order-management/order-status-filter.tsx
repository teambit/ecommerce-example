import React from 'react';
import classNames from 'classnames';
import styles from './order-status-filter.module.scss';

export type OrderStatusFilterProps = {
  /**
   * Currently selected status
   */
  selectedStatus: string;
  /**
   * Callback when status changes
   */
  onChange: (status: string) => void;
  /**
   * Additional class name
   */
  className?: string;
};

export function OrderStatusFilter({ 
  selectedStatus, 
  onChange, 
  className 
}: OrderStatusFilterProps) {
  const statuses = [
    { value: '', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];
  
  return (
    <div className={classNames(styles.container, className)}>
      <label htmlFor="status-filter" className={styles.label}>
        Status
      </label>
      <select
        id="status-filter"
        className={styles.select}
        value={selectedStatus}
        onChange={(e) => onChange(e.target.value)}
      >
        {statuses.map((status) => (
          <option key={status.value} value={status.value}>
            {status.label}
          </option>
        ))}
      </select>
    </div>
  );
}