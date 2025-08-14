import React from 'react';
import classNames from 'classnames';
import styles from './date-range-filter.module.scss';

export type DateRangeFilterProps = {
  /**
   * Start date string in YYYY-MM-DD format
   */
  startDate: string;
  /**
   * End date string in YYYY-MM-DD format
   */
  endDate: string;
  /**
   * Callback when date range changes
   */
  onChange: (startDate: string, endDate: string) => void;
  /**
   * Additional class name
   */
  className?: string;
};

export function DateRangeFilter({
  startDate,
  endDate,
  onChange,
  className
}: DateRangeFilterProps) {
  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value, endDate);
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(startDate, e.target.value);
  };

  const handleClear = () => {
    onChange('', '');
  };

  return (
    <div className={classNames(styles.container, className)}>
      <div className={styles.header}>
        <span className={styles.label}>Date Range</span>
        {(startDate || endDate) && (
          <button 
            onClick={handleClear} 
            className={styles.clearButton}
            type="button"
          >
            Clear
          </button>
        )}
      </div>
      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="start-date" className={styles.fieldLabel}>
            From
          </label>
          <input
            id="start-date"
            type="date"
            className={styles.dateInput}
            value={startDate}
            onChange={handleStartDateChange}
            max={endDate || undefined}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="end-date" className={styles.fieldLabel}>
            To
          </label>
          <input
            id="end-date"
            type="date"
            className={styles.dateInput}
            value={endDate}
            onChange={handleEndDateChange}
            min={startDate || undefined}
          />
        </div>
      </div>
    </div>
  );
}