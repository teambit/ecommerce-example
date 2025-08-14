/* eslint-disable jsx-a11y/role-has-required-aria-props */
/* eslint-disable jsx-a11y/interactive-supports-focus */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useState, useRef, useEffect } from 'react';
import classNames from 'classnames';
import styles from './select-list.module.scss';

export type Option = {
  /**
   * The unique identifier for the option
   */
  value: string;
  
  /**
   * The display text for the option
   */
  label: string;
  
  /**
   * Whether the option is disabled
   */
  disabled?: boolean;
};

export type SelectListProps = {
  /**
   * Array of options to display in the select list
   */
  options: Option[];
  
  /**
   * The currently selected value
   */
  value?: string;
  
  /**
   * Placeholder text when no option is selected
   */
  placeholder?: string;
  
  /**
   * Callback function when selection changes
   */
  onChange?: (value: string) => void;
  
  /**
   * Whether the select list is disabled
   */
  disabled?: boolean;
  
  /**
   * Custom class name for the select list
   */
  className?: string;
  
  /**
   * Error message to display
   */
  error?: string;
  
  /**
   * Label text for the select list
   */
  label?: string;
  
  /**
   * Custom styles for the select
   */
  style?: React.CSSProperties;
  
  /**
   * Optional id for the select element
   */
  id?: string;
  
  /**
   * Optional name for the select element
   */
  name?: string;
  
  /**
   * Whether the field is required
   */
  required?: boolean;
};

export function SelectList({
  options = [],
  value = '',
  placeholder = 'Select an option',
  onChange,
  disabled = false,
  className,
  error,
  label,
  style,
  id,
  name,
  required = false
}: SelectListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value);
  const selectRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    setSelectedValue(value);
  }, [value]);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const handleOptionClick = (option: Option) => {
    if (option.disabled) return;
    
    setSelectedValue(option.value);
    setIsOpen(false);
    onChange?.(option.value);
  };
  
  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };
  
  const selectedOption = options.find(option => option.value === selectedValue);
  const displayValue = selectedOption ? selectedOption.label : placeholder;
  
  return (
    <div 
      className={classNames(styles.selectContainer, className)}
      style={style}
      ref={selectRef}
    >
      {label && (
        <label 
          className={styles.label}
          htmlFor={id}
        >
          {label} {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div 
        className={classNames(
          styles.select,
          { 
            [styles.disabled]: disabled,
            [styles.error]: !!error,
            [styles.open]: isOpen
          }
        )}
        onClick={toggleDropdown}
        id={id}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-disabled={disabled}
        role="combobox"
      >
        <div className={styles.selectedValue}>
          {displayValue}
        </div>
        <div className={styles.arrow}>
          <svg 
            width="12" 
            height="8" 
            viewBox="0 0 12 8" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={classNames(styles.arrowIcon, { [styles.open]: isOpen })}
          >
            <path d="M1 1.5L6 6.5L11 1.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      
      {isOpen && (
        <ul className={styles.options} role="listbox">
          {options.map((option) => (
            <li
              key={option.value}
              className={classNames(
                styles.option,
                {
                  [styles.selected]: option.value === selectedValue,
                  [styles.disabled]: option.disabled
                }
              )}
              onClick={() => handleOptionClick(option)}
              aria-selected={option.value === selectedValue}
              role="option"
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
      
      {error && <div className={styles.errorMessage}>{error}</div>}
    </div>
  );
}