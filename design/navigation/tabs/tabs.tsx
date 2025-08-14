// @ts-nocheck
import React, { useState, useCallback, type ReactNode } from 'react';
import classNames from 'classnames';
import styles from './tabs.module.scss';

export type TabItem = {
  /**
   * Unique identifier for the tab
   */
  id: string;
  
  /**
   * Label to display in the tab
   */
  label: string;
  
  /**
   * Content to display when this tab is active
   */
  content: ReactNode;
  
  /**
   * Optional icon to display before the label
   */
  icon?: React.ComponentType;
  
  /**
   * Whether this tab is disabled
   */
  disabled?: boolean;
};

export type TabsProps = {
  /**
   * Array of tab items to display
   */
  items: TabItem[];
  
  /**
   * Default active tab ID (optional)
   */
  defaultActiveId?: string;
  
  /**
   * Callback when tab is changed
   */
  onChange?: (tabId: string) => void;
  
  /**
   * Additional class name for the tabs component
   */
  className?: string;
  
  /**
   * Additional class name for the tab content
   */
  contentClassName?: string;
  
  /**
   * Additional styles
   */
  style?: React.CSSProperties;
};

export function Tabs({
  items = [],
  defaultActiveId,
  onChange,
  className,
  contentClassName,
  style,
}: TabsProps) {
  const [activeId, setActiveId] = useState(defaultActiveId || (items.length > 0 ? items[0].id : ''));
  
  const handleTabClick = useCallback((id: string) => {
    setActiveId(id);
    onChange?.(id);
  }, [onChange]);
  
  const activeContent = items.find(item => item.id === activeId)?.content;

  return (
    <div className={classNames(styles.tabsContainer, className)} style={style}>
      <div className={styles.tabList} role="tablist">
        {items.map(tab => {
          const isActive = tab.id === activeId;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tab-panel-${tab.id}`}
              id={`tab-${tab.id}`}
              className={classNames(
                styles.tabItem,
                { [styles.activeTab]: isActive, [styles.disabledTab]: tab.disabled }
              )}
              onClick={() => !tab.disabled && handleTabClick(tab.id)}
              disabled={tab.disabled}
            >
              {Icon && <span className={styles.tabIcon}><Icon /></span>}
              <span className={styles.tabLabel}>{tab.label}</span>
              {isActive && <span className={styles.activeIndicator} />}
            </button>
          );
        })}
      </div>
      
      <div 
        className={classNames(styles.tabContent, contentClassName)}
        role="tabpanel"
        id={`tab-panel-${activeId}`}
        aria-labelledby={`tab-${activeId}`}
      >
        {activeContent}
      </div>
    </div>
  );
}