export type PlainProduct = {
  /**
   * Unique identifier for the product.
   */
  id: string;

  /**
   * Name of the product.
   */
  name: string;

  /**
   * Description of the product.
   */
  description: string;

  /**
   * Price of the product.
   */
  price: number;

  /**
   * URL to the product image.
   */
  imageUrl: string;

  /**
   * ID of the category the product belongs to.
   */
  categoryId: string;
}