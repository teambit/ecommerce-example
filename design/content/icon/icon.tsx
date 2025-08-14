import React, { ComponentType } from 'react';
import classNames from 'classnames';
import styles from './icon.module.scss';

export type IconProps = {
  /**
   * The size of the icon in pixels
   */
  size?: number;
  
  /**
   * The color of the icon
   */
  color?: string;
  
  /**
   * Click event handler
   */
  onClick?: () => void;
  
  /**
   * Additional class name for custom styling
   */
  className?: string;
  
  /**
   * Custom style object
   */
  style?: React.CSSProperties;
  
  /**
   * Whether the icon should rotate 180 degrees
   */
  flip?: boolean;
  
  /**
   * Whether the icon should spin
   */
  spin?: boolean;
  
  /**
   * Whether the icon should pulse
   */
  pulse?: boolean;
  
  /**
   * Title for accessibility
   */
  title?: string;
};

export function Icon({
  size = 24,
  color,
  onClick,
  className,
  style,
  flip = false,
  spin = false,
  pulse = false,
  title,
  ...svgProps
}: IconProps & React.SVGProps<SVGSVGElement>) {
  const iconStyle: React.CSSProperties = {
    width: size,
    height: size,
    ...(color ? { fill: color } : {}),
    ...style
  };

  const iconClassNames = classNames(
    styles.icon,
    {
      [styles.flip]: flip,
      [styles.spin]: spin,
      [styles.pulse]: pulse,
      [styles.clickable]: !!onClick
    },
    className
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={iconClassNames}
      style={iconStyle}
      onClick={onClick}
      role={onClick ? 'button' : 'img'}
      aria-hidden={!title}
      {...svgProps}
    >
      {title && <title>{title}</title>}
      {/* SVG content will be provided by components that extend this base component */}
    </svg>
  );
}

/**
 * Creates an icon component from an SVG path
 */
export function createIcon(path: React.ReactNode): ComponentType<IconProps> {
  return (props: IconProps) => (
    <Icon {...props}>
      {path}
    </Icon>
  );
}