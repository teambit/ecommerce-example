import { Product } from '@shop-online/products.entities.product';

export type ProductCardProps = {
  /**
   * The product to display in the card
   */
  product: Product;
  
  /**
   * Optional click handler for the product card
   */
  onClick?: () => void;
  
  /**
   * Optional handler for adding product to cart
   */
  onAddToCart?: (product: Product) => void;
  
  /**
   * Optional class name for custom styling
   */
  className?: string;
  
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};