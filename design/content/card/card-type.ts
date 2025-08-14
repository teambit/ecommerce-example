/**
 * Defines the variant options for the Card component.
 * Each variant offers a different visual style and emphasis level.
 */
export type CardVariant = 'default' | 'elevated' | 'outlined' | 'featured';

/**
 * Defines the header properties for the Card component.
 */
export type CardHeaderProps = {
  /**
   * The title text to display in the header.
   */
  title?: string;
  
  /**
   * Additional content to display in the header alongside the title.
   */
  content?: React.ReactNode;
  
  /**
   * Additional class name for custom styling of the header.
   */
  className?: string;
};

/**
 * Defines the footer properties for the Card component.
 */
export type CardFooterProps = {
  /**
   * The content to display in the footer.
   */
  content: React.ReactNode;
  
  /**
   * Additional class name for custom styling of the footer.
   */
  className?: string;
};