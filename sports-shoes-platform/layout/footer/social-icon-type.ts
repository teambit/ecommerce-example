import type { ComponentType } from 'react';

/**
 * Type definition for social media icons in the footer
 */
export type SocialIconType = {
  /**
   * Name of the social media platform
   */
  name: string;
  
  /**
   * URL the icon links to
   */
  href: string;
  
  /**
   * Whether the link points to an external site
   */
  external?: boolean;
  
  /**
   * Icon component to render
   */
  icon: ComponentType;
};