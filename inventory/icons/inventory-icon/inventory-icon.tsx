import React, { ComponentType } from 'react';
import classNames from 'classnames';
import styles from './inventory-icon.module.scss';

export type InventoryIconProps = {
  /**
   * Size of the icon in pixels
   */
  size?: number;
  /**
   * Title for accessibility
   */
  title?: string;
  /**
   * Additional class name
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function InventoryIcon({ 
  size = 24, 
  title = 'Inventory', 
  className, 
  style 
}: InventoryIconProps): JSX.Element {
  return (
    <svg 
      width={size} 
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={classNames(styles.icon, className)}
      style={style}
      aria-hidden={!title}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      <path 
        d="M20 2H4C3 2 2 2.9 2 4V7.01C2 7.73 2.43 8.35 3 8.7V20C3 21.1 4.1 22 5 22H19C19.9 22 21 21.1 21 20V8.7C21.57 8.35 22 7.73 22 7.01V4C22 2.9 21 2 20 2ZM19 20H5V9H19V20ZM20 7H4V4H20V7Z" 
        fill="currentColor"
      />
      <path 
        d="M15 12H9C8.45 12 8 12.45 8 13C8 13.55 8.45 14 9 14H15C15.55 14 16 13.55 16 13C16 12.45 15.55 12 15 12Z" 
        fill="currentColor"
      />
    </svg>
  );
}