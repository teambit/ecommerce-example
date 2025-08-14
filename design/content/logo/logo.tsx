import React, { ComponentType } from 'react';
import { Link } from '@shop-online/design.navigation.link';
import classNames from 'classnames';
import styles from './logo.module.scss';

export type LogoProps = {
  /**
   * The name of the brand to display next to the logo
   */
  name?: string;
  
  /**
   * Optional slogan to display under the brand name
   */
  slogan?: string;
  
  /**
   * URL to navigate to when logo is clicked
   */
  href?: string;
  
  /**
   * Size of the logo in pixels
   */
  size?: number;
  
  /**
   * Custom SVG source to override the default logo
   */
  src?: string;
  
  /**
   * Display only the logo without text
   */
  minimal?: boolean;
  
  /**
   * Additional class name for styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * A versatile brand logo component for sports shoes e-commerce platform
 */
export function Logo({
  name = 'ShoeSpot',
  slogan = 'Run Your Way',
  href = '/',
  size = 40,
  src,
  minimal = false,
  className,
  style
}: LogoProps) {
  const logoSize = { width: size, height: size };
  
  const renderLogo = () => {
    if (src) {
      return <img src={src} alt={`${name} logo`} style={logoSize} className={styles.logoImage} />;
    }
    
    return (
      <svg 
        viewBox="0 0 100 100" 
        xmlns="http://www.w3.org/2000/svg"
        style={logoSize}
        className={styles.logoSvg}
      >
        <path 
          d="M50 5C25.147 5 5 25.147 5 50s20.147 45 45 45 45-20.147 45-45S74.853 5 50 5zm0 8c20.435 0 37 16.565 37 37S70.435 87 50 87 13 70.435 13 50s16.565-37 37-37z" 
          className={styles.logoOutline}
        />
        <path 
          d="M70 30c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm-40 10c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm20 5c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm20 10c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm-40 10c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5z" 
          className={styles.logoDetail}
        />
        <path 
          d="M30 35L70 65M30 65L70 35" 
          className={styles.logoStrike}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    );
  };

  const logoContent = (
    <div className={classNames(styles.logoContainer, className, {
      [styles.minimal]: minimal
    })} style={style}>
      {renderLogo()}
      
      {!minimal && (
        <div className={styles.textContainer}>
          <span className={styles.name}>{name}</span>
          {slogan && <span className={styles.slogan}>{slogan}</span>}
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className={styles.logoLink}>
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}