import type { ComponentType } from 'react';

export type UserBarMenuItemType = {
  /**
   * Unique name for the menu item
   */
  name: string;
  
  /**
   * Display label for the menu item
   */
  label: string;
  
  /**
   * Link destination for the menu item
   */
  href: string;
  
  /**
   * Optional icon component to display next to the label
   */
  icon?: ComponentType;
  
  /**
   * Optional weight to control menu item order
   * Lower numbers appear first
   */
  weight?: number;
};