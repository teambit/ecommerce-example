import { PlainProductCategory } from './product-category-type.js';

export class ProductCategory {
  constructor(
    /**
     * Unique identifier for the product category.
     */
    readonly id: string,

    /**
     * Name of the product category.
     */
    readonly name: string,

    /**
     * Description of the product category.
     */
    readonly description: string,

    /**
     * Optional URL for the category image.
     */
    readonly imageUrl?: string,
  ) {}

  /**
   * Serializes a ProductCategory instance into a plain object.
   * @returns PlainProductCategory - A serializable plain object.
   */
  toObject(): PlainProductCategory {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      imageUrl: this.imageUrl,
    };
  }

  /**
   * Creates a ProductCategory instance from a plain object.
   * @param plainProductCategory - The plain object to create a ProductCategory from.
   * @returns A new ProductCategory instance.
   */
  static from(plainProductCategory: PlainProductCategory): ProductCategory {
    return new ProductCategory(
      plainProductCategory.id,
      plainProductCategory.name,
      plainProductCategory.description,
      plainProductCategory.imageUrl
    );
  }
}