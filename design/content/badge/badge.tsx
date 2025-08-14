import { ComponentType, ReactNode } from 'react';
import classNames from 'classnames';
import styles from './badge.module.scss';

export type BadgeSize = 'small' | 'medium' | 'large';
export type BadgeVariant = 'filled' | 'outlined' | 'subtle';
export type BadgeColor = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'info';

export type BadgeProps = {
  /**
   * The text to display inside the badge
   */
  label: string;
  
  /**
   * The visual style variant of the badge
   * @default 'filled'
   */
  variant?: BadgeVariant;
  
  /**
   * The size of the badge
   * @default 'medium'
   */
  size?: BadgeSize;
  
  /**
   * The color theme of the badge
   * @default 'primary'
   */
  color?: BadgeColor;
  
  /**
   * Optional icon to display before the label
   */
  icon?: ComponentType;
  
  /**
   * Additional class name for custom styling
   */
  className?: string;
  
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};

export function Badge({
  label,
  variant = 'filled',
  size = 'medium',
  color = 'primary',
  icon: Icon,
  className,
  style,
}: BadgeProps) {
  return (
    <span 
      className={classNames(
        styles.badge,
        styles[variant],
        styles[size],
        styles[`color${color.charAt(0).toUpperCase() + color.slice(1)}`],
        className
      )}
      style={style}
    >
      {Icon && <span className={styles.iconWrapper}><Icon /></span>}
      <span className={styles.label}>{label}</span>
    </span>
  );
}