/**
 * Properties for the Image component
 */
export type ImageProps = {
  /**
   * URL source of the image
   */
  src: string;

  /**
   * Alternative text for the image for accessibility
   */
  alt: string;

  /**
   * Width of the image (optional)
   */
  width?: number | string;

  /**
   * Height of the image (optional)
   */
  height?: number | string;

  /**
   * Optional CSS class name for styling
   */
  className?: string;

  /**
   * Optional inline style object
   */
  style?: React.CSSProperties;

  /**
   * Optional callback function when the image is loaded
   */
  onLoad?: () => void;

  /**
   * Optional callback function when the image fails to load
   */
  onError?: () => void;

  /**
   * Optional loading attribute for browser lazy loading
   */
  loading?: 'lazy' | 'eager';

  /**
   * Optional object-fit property to control how the image fits its container
   */
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
};