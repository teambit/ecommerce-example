import { PlainProduct } from './product-type.js';

export class Product {
  constructor(
    /**
     * Unique identifier for the product.
     */
    readonly id: string,

    /**
     * Name of the product.
     */
    readonly name: string,

    /**
     * Description of the product.
     */
    readonly description: string,

    /**
     * Price of the product.
     */
    readonly price: number,

    /**
     * URL to the product image.
     */
    readonly imageUrl: string,

    /**
     * ID of the category the product belongs to.
     */
    readonly categoryId: string
  ) {}

  /**
   * Serializes a Product into a plain object.
   */
  toObject(): PlainProduct {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      price: this.price,
      imageUrl: this.imageUrl,
      categoryId: this.categoryId
    };
  }

  /**
   * Creates a Product object from a plain object.
   */
  static from(plainProduct: PlainProduct): Product {
    return new Product(
      plainProduct.id,
      plainProduct.name,
      plainProduct.description,
      plainProduct.price,
      plainProduct.imageUrl,
      plainProduct.categoryId
    );
  }
}