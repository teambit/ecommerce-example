import type { ReactNode } from 'react';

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