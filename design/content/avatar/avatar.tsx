import { ReactNode } from 'react';
import classNames from 'classnames';
import styles from './avatar.module.scss';

export type AvatarSize = 'small' | 'medium' | 'large' | 'xlarge';
export type AvatarShape = 'circle' | 'square' | 'rounded';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

export type AvatarProps = {
  /**
   * The image source URL for the avatar
   */
  src?: string;
  
  /**
   * Alternative text for the avatar image
   */
  alt?: string;
  
  /**
   * The size of the avatar
   * @default 'medium'
   */
  size?: AvatarSize;
  
  /**
   * The shape of the avatar
   * @default 'circle'
   */
  shape?: AvatarShape;
  
  /**
   * Initial letters to display when no image is available
   */
  initials?: string;
  
  /**
   * Avatar status indicator
   */
  status?: AvatarStatus;
  
  /**
   * Custom badge element to display on the avatar
   */
  badge?: ReactNode;
  
  /**
   * Click handler for the avatar
   */
  onClick?: () => void;
  
  /**
   * Additional class name
   */
  className?: string;
  
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
};

export function Avatar({
  src,
  alt = 'User avatar',
  size = 'medium',
  shape = 'circle',
  initials,
  status,
  badge,
  onClick,
  className,
  style,
}: AvatarProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const renderContent = () => {
    if (src) {
      return <img src={src} alt={alt} className={styles.image} />;
    }
    
    if (initials) {
      return <span className={styles.initials}>{initials}</span>;
    }
    
    return <span className={styles.placeholder} />;
  };

  const renderStatus = () => {
    if (!status) return null;
    
    return <span className={classNames(styles.status, styles[`status${status.charAt(0).toUpperCase() + status.slice(1)}`])} />;
  };

  return (
    <div 
      className={classNames(
        styles.avatar,
        styles[`size${size.charAt(0).toUpperCase() + size.slice(1)}`],
        styles[`shape${shape.charAt(0).toUpperCase() + shape.slice(1)}`],
        onClick && styles.clickable,
        className
      )}
      onClick={handleClick}
      style={style}
    >
      {renderContent()}
      {renderStatus()}
      {badge && <div className={styles.badge}>{badge}</div>}
    </div>
  );
}