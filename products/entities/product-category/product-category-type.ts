export type PlainProductCategory = {
  /**
   * Unique identifier for the product category.
   */
  id: string;

  /**
   * Name of the product category.
   */
  name: string;

  /**
   * Description of the product category.
   */
  description: string;

  /**
   * Optional URL for the category image.
   */
  imageUrl?: string;
}