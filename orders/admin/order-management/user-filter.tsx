import React, { useState } from 'react';
import classNames from 'classnames';
import styles from './user-filter.module.scss';

export type UserFilterProps = {
  /**
   * Currently selected user ID
   */
  selectedUserId: string;
  /**
   * Callback when user ID changes
   */
  onChange: (userId: string) => void;
  /**
   * Additional class name
   */
  className?: string;
};

export function UserFilter({
  selectedUserId,
  onChange,
  className
}: UserFilterProps) {
  const [inputValue, setInputValue] = useState(selectedUserId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onChange(inputValue.trim());
  };

  const handleClear = () => {
    setInputValue('');
    onChange('');
  };

  return (
    <div className={classNames(styles.container, className)}>
      <label htmlFor="user-filter" className={styles.label}>
        Customer ID
      </label>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          id="user-filter"
          type="text"
          className={styles.input}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter customer ID"
        />
        <div className={styles.actions}>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={!inputValue.trim()}
          >
            Apply
          </button>
          {selectedUserId && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
            >
              Clear
            </button>
          )}
        </div>
      </form>
    </div>
  );
}