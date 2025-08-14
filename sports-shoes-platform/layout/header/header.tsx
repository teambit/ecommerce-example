// @ts-nocheck
import type { ComponentType, ReactNode } from 'react';
import { Link } from '@shop-online/design.navigation.link';
import { Logo } from '@shop-online/design.content.logo';
import { ThemeToggler } from '@shop-online/design.actions.theme-toggler';
import { Flex, FlexProps } from '@shop-online/design.layouts.flex';
import classNames from 'classnames';
import styles from './header.module.scss';
import { HeaderLinkType } from './header-link-type.js';

export type HeaderProps = {
  /**
   * Links to display in the header navigation
   */
  links?: HeaderLinkType[];
  
  /**
   * Logo to display in the header
   */
  logo?: ReactNode;
  
  /**
   * User bar component to display in the header
   */
  userBar?: ReactNode;
  
  /**
   * Additional actions to display in the header
   */
  actions?: ComponentType[];
  
  /**
   * Whether to show the theme toggler
   */
  showThemeToggler?: boolean;
  
  /**
   * Additional class name
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function Header({
  links = [
    { id: '1', label: 'Running', href: '/products?category=running' },
    { id: '2', label: 'Basketball', href: '/products?category=basketball' },
    { id: '3', label: 'Training', href: '/products?category=training' },
    { id: '4', label: 'Lifestyle', href: '/products?category=lifestyle' },
  ],
  logo = <Logo name="ShoeSpot" slogan="Run Your Way" />,
  userBar,
  actions = [],
  showThemeToggler = true,
  className,
  style,
}: HeaderProps) {
  return (
    <header className={classNames(styles.header, className)} style={style}>
      <Flex 
        className={styles.container} 
        alignItems="center" 
        justifyContent="space-between"
        fullWidth
      >
        <Flex className={styles.leftSection} alignItems="center" gap="var(--spacing-medium)">
          <div className={styles.logoWrapper}>
            {logo}
          </div>
          
          <nav className={styles.navigation}>
            <Flex as="ul" className={styles.navList} gap="var(--spacing-medium)" component="ul">
              {links.map((link) => (
                <li key={link.id} className={styles.navItem}>
                  <Link 
                    href={link.href} 
                    className={styles.navLink}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </Flex>
          </nav>
        </Flex>
        
        <Flex className={styles.rightSection} alignItems="center" gap="var(--spacing-medium)">
          {actions.map((Action, index) => (
            <div key={index} className={styles.action}>
              <Action />
            </div>
          ))}
          
          {showThemeToggler && (
            <div className={styles.themeToggler}>
              <ThemeToggler showLabel size={20} />
            </div>
          )}
          
          {userBar && (
            <div className={styles.userBar}>
              {userBar}
            </div>
          )}
        </Flex>
      </Flex>
    </header>
  );
}