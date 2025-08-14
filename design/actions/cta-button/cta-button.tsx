import React, { useState, useCallback, MouseEvent } from 'react';
import classNames from 'classnames';
import { Link } from '@shop-online/design.navigation.link';
import styles from './cta-button.module.scss';

export type ButtonAppearance = 'primary' | 'secondary' | 'tertiary';

export type CtaButtonProps = {
  /**
   * The content of the button
   */
  children: React.ReactNode;
  
  /**
   * The appearance style of the button
   * @default 'primary'
   */
  appearance?: ButtonAppearance;
  
  /**
   * The function to call when the button is clicked
   */
  onClick?: (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  
  /**
   * The type of button
   * @default 'button'
   */
  type?: 'button' | 'submit' | 'reset';
  
  /**
   * URL to navigate to when clicked (renders as Link component)
   */
  href?: string;
  
  /**
   * Whether the button is disabled
   * @default false
   */
  disabled?: boolean;
  
  /**
   * Whether the link is external (only applies when href is provided)
   * @default false
   */
  external?: boolean;
  
  /**
   * Additional class name for the button
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function CtaButton({
  children,
  appearance = 'primary',
  onClick,
  type = 'button',
  href,
  disabled = false,
  external = false,
  className,
  style,
}: CtaButtonProps) {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  
  const handleRippleEffect = useCallback((e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (disabled) return;
    
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const id = Date.now();
    setRipples((prevRipples) => [...prevRipples, { id, x, y }]);
    
    // Clean up ripple after animation completes
    setTimeout(() => {
      setRipples((prevRipples) => prevRipples.filter((ripple) => ripple.id !== id));
    }, 600);
  }, [disabled]);
  
  const handleClick = useCallback((e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    
    handleRippleEffect(e);
    onClick?.(e);
  }, [disabled, onClick, handleRippleEffect]);
  
  const buttonClasses = classNames(
    styles.button,
    styles[appearance],
    className
  );
  
  if (href) {
    return (
      <Link
        href={href}
        external={external}
        className={buttonClasses}
        style={style}
        onClick={handleClick}
        rel={external ? 'noopener noreferrer' : undefined}
        target={external ? '_blank' : '_self'}
      >
        {children}
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className={styles.ripple}
            style={{
              left: ripple.x,
              top: ripple.y,
            }}
          />
        ))}
      </Link>
    );
  }
  
  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled}
      style={style}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={styles.ripple}
          style={{
            left: ripple.x,
            top: ripple.y,
          }}
        />
      ))}
    </button>
  );
}