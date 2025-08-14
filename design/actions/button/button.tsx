import { ReactNode, ButtonHTMLAttributes, MouseEvent } from 'react';
import { Link } from '@shop-online/design.navigation.link';
import classNames from 'classnames';
import styles from './button.module.scss';

/**
 * Appearance variants for the button
 */
export type ButtonAppearance = 'primary' | 'secondary' | 'tertiary';

/**
 * Props for the Button component
 */
export type ButtonProps = {
  /**
   * Button content
   */
  children: ReactNode;
  
  /**
   * Function to call when button is clicked
   */
  onClick?: (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  
  /**
   * Type of button
   */
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  
  /**
   * URL to navigate to (turns button into link)
   */
  href?: string;
  
  /**
   * Whether the button is disabled
   */
  disabled?: boolean;
  
  /**
   * Whether the link is external (opens in new tab)
   */
  external?: boolean;
  
  /**
   * Additional CSS class name
   */
  className?: string;
  
  /**
   * Visual appearance of the button
   */
  appearance?: ButtonAppearance;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * A versatile and accessible button component for the sports shoes e-commerce platform.
 * Supports different visual styles and can transform into a link when needed.
 */
export function Button({
  children,
  onClick,
  type = 'button',
  href,
  disabled = false,
  external = false,
  className,
  appearance = 'primary',
  style,
}: ButtonProps) {
  const buttonClasses = classNames(
    styles.button,
    styles[appearance],
    {
      [styles.disabled]: disabled
    },
    className
  );

  // If href is provided, render as Link
  if (href) {
    return (
      <Link
        href={href}
        external={external}
        className={buttonClasses}
        onClick={onClick as (event: MouseEvent<HTMLAnchorElement>) => void}
        rel={external ? 'noopener noreferrer' : undefined}
        target={external ? '_blank' : undefined}
        style={style}
      >
        {children}
      </Link>
    );
  }

  // Otherwise render as button
  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  );
}