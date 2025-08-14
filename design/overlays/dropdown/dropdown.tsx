import React, { useState, useRef, useEffect, ReactNode, ComponentType } from 'react';
import classNames from 'classnames';
import styles from './dropdown.module.scss';

export type OpenPosition = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

export type DropdownProps = {
  /**
   * Component to trigger the dropdown
   */
  trigger: ReactNode;
  
  /**
   * Content to be shown in the dropdown overlay
   */
  children: ReactNode;
  
  /**
   * Position of the dropdown relative to the trigger
   */
  openPosition?: OpenPosition;
  
  /**
   * Optional click event handler
   */
  onClick?: (isOpen: boolean) => void;
  
  /**
   * Additional class name for styling
   */
  className?: string;
  
  /**
   * Additional class name for dropdown content
   */
  contentClassName?: string;
  
  /**
   * Additional class name for the trigger wrapper
   */
  triggerClassName?: string;
  
  /**
   * Additional style properties
   */
  style?: React.CSSProperties;
};

export function Dropdown({
  trigger,
  children,
  openPosition = 'bottom-left',
  onClick,
  className,
  contentClassName,
  triggerClassName,
  style
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    if (onClick) {
      onClick(newState);
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div 
      className={classNames(styles.dropdown, className)} 
      ref={dropdownRef}
      style={style}
    >
      <div 
        className={classNames(styles.trigger, triggerClassName)}
        onClick={toggleDropdown}
      >
        {trigger}
      </div>
      {isOpen && (
        <div 
          className={classNames(
            styles.content,
            styles[openPosition],
            contentClassName
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}