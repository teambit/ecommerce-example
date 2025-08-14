/**
 * Type definition for links displayed in the footer
 */
export type FooterLinkType = {
  /**
   * The visible text for the link
   */
  label: string;
  
  /**
   * URL the link navigates to
   */
  href: string;
  
  /**
   * Whether the link points to an external site
   */
  external?: boolean;
};