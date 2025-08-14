/**
 * Type definition for a header navigation link
 */
export type HeaderLinkType = {
  /**
   * Unique identifier for the link
   */
  id: string;
  
  /**
   * Display text for the link
   */
  label: string;
  
  /**
   * URL destination for the link
   */
  href: string;
  
  /**
   * Optional icon to display with the link
   */
  icon?: React.ComponentType;
  
  /**
   * Optional weight for ordering links
   */
  weight?: number;
};