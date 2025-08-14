import React, { ReactNode } from 'react';
import { Helmet } from 'react-helmet';
import classNames from 'classnames';
import { Tabs } from '@shop-online/design.navigation.tabs';
import type { TabItem } from '@shop-online/design.navigation.tabs';
import styles from './page-layout.module.scss';

export type PageLayoutProps = {
  /**
   * The title of the page displayed in the browser tab
   */
  title: string;
  /**
   * The main content of the page
   */
  children: ReactNode;
  /**
   * Optional description meta tag for SEO
   */
  description?: string;
  /**
   * Optional keywords meta tag for SEO
   */
  keywords?: string;
  /**
   * Optional canonical URL for SEO
   */
  canonicalUrl?: string;
  /**
   * Navigation tabs to display at the top of the content area
   */
  navigationTabs?: any;
  /**
   * Default active navigation tab ID
   */
  defaultActiveTabId?: string;
  /**
   * Callback when a navigation tab is changed
   */
  onNavigationChange?: (tabId: string) => void;
  /**
   * Additional class name for the page layout
   */
  className?: string;
  /**
   * Additional class name for the content area
   */
  contentClassName?: string;
  /**
   * Additional styles for the page layout
   */
  style?: React.CSSProperties;
};

export function PageLayout({
  title,
  children,
  description,
  keywords,
  canonicalUrl,
  navigationTabs = [],
  defaultActiveTabId,
  onNavigationChange,
  className,
  contentClassName,
  style,
}: PageLayoutProps) {
  return (
    <div className={classNames(styles.pageLayout, className)} style={style}>
      <Helmet>
        <title>{title}</title>
        {description && <meta name="description" content={description} />}
        {keywords && <meta name="keywords" content={keywords} />}
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
        <meta property="og:title" content={title} />
        {description && <meta property="og:description" content={description} />}
      </Helmet>

      <div className={styles.container}>
        {navigationTabs.length > 0 && (
          <div className={styles.navigationContainer}>
            <Tabs
              items={navigationTabs}
              defaultActiveId={defaultActiveTabId}
              onChange={onNavigationChange}
              className={styles.navigation}
            />
          </div>
        )}
        
        <main className={classNames(styles.content, contentClassName)}>
          {children}
        </main>
      </div>
    </div>
  );
}