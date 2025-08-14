/* eslint-disable @typescript-eslint/no-shadow */
import { useState } from 'react';
import { Link, useNavigate } from '@shop-online/design.navigation.link';
import { Avatar } from '@shop-online/design.content.avatar';
import { Button } from '@shop-online/design.actions.button';
import { Dropdown } from '@shop-online/design.overlays.dropdown';
import { useAuth } from '@shop-online/sports-shoes-platform.hooks.use-auth';
import classNames from 'classnames';
import styles from './user-bar.module.scss';
import { UserBarMenuItemType } from './user-bar-menu-item-type.js';

export type UserBarProps = {
  /**
   * Menu items to be displayed in the dropdown
   */
  menuItems?: UserBarMenuItemType[];
  /**
   * Additional class name for styling
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function UserBar({ 
  menuItems = [],
  className,
  style
}: UserBarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    navigate('/');
  };

  const handleSignUp = () => {
    navigate('/signup');
  };

  const handleMenuClick = (isOpen: boolean) => {
    setIsOpen(isOpen);
  };

  return (
    <div className={classNames(styles.userBar, className)} style={style}>
      {user ? (
        <Dropdown 
          trigger={
            <button className={styles.avatarTrigger}>
              <Avatar 
                src={user.avatar}
                initials={user.name ? user.name.substring(0, 2).toUpperCase() : user.username.substring(0, 2).toUpperCase()}
                size="medium"
                className={styles.avatar}
              />
              <span className={styles.username}>{user.name || user.username}</span>
            </button>
          }
          onClick={handleMenuClick}
          openPosition="bottom-right"
          contentClassName={styles.dropdownContent}
        >
          <div className={styles.menuContainer}>
            <div className={styles.userInfo}>
              <Avatar 
                src={user.avatar}
                initials={user.name ? user.name.substring(0, 2).toUpperCase() : user.username.substring(0, 2).toUpperCase()}
                size="large"
              />
              <div className={styles.userDetails}>
                <div className={styles.name}>{user.name || user.username}</div>
                <div className={styles.email}>{user.email}</div>
              </div>
            </div>
            
            <ul className={styles.menuItems}>
              {menuItems.map((item, index) => (
                <li key={`menu-item-${index}`} className={styles.menuItem}>
                  <Link href={item.href} className={styles.menuLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className={styles.logoutContainer}>
              <button 
                onClick={handleLogout} 
                className={styles.logoutButton}
              >
                Logout
              </button>
            </div>
          </div>
        </Dropdown>
      ) : (
        <div className={styles.authActions}>
          <Link href="/login" className={styles.loginLink}>
            Login
          </Link>
          <Button 
            appearance="primary" 
            onClick={handleSignUp}
            className={styles.signupButton}
          >
            Get started
          </Button>
        </div>
      )}
    </div>
  );
}