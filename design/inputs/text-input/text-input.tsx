import React from 'react';
import classNames from 'classnames';
import styles from './text-input.module.scss';

export type TextInputProps = {
  /**
   * Input id attribute
   */
  id?: string;
  /**
   * Input value
   */
  value?: string;
  /**
   * Input change handler
   */
  onChange?: (value: string) => void;
  /**
   * Placeholder text
   */
  placeholder?: string;
  /**
   * Input type (text, password, email, etc.)
   */
  type?: string;
  /**
   * Input name attribute
   */
  name?: string;
  /**
   * Additional class name
   */
  className?: string;
  /**
   * Custom styles
   */
  style?: React.CSSProperties;
  /**
   * Whether the input is disabled
   */
  disabled?: boolean;
  /**
   * Whether the input is required
   */
  required?: boolean;
  /**
   * Error message to display
   */
  error?: string;
  /**
   * Label text
   */
  label?: string;
};

export function TextInput({
  id,
  value = '',
  onChange,
  placeholder = 'Enter text...',
  type = 'text',
  name,
  className,
  style,
  disabled = false,
  required = false,
  error,
  label,
}: TextInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={classNames(styles.inputContainer, className)} style={style}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <div className={styles.inputWrapper}>
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={classNames(styles.input, {
            [styles.inputError]: error,
            [styles.disabled]: disabled
          })}
        />
      </div>
      {error && <div className={styles.errorMessage}>{error}</div>}
    </div>
  );
}