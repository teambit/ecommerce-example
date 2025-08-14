/**
 * Options for listing products.
 */
export type ListProductsOptions = {
  /**
   * Maximum number of products to return.
   */
  limit?: number;
  /**
   * Number of products to skip.
   */
  offset?: number;
  /**
   * Field to sort by.
   */
  sortBy?: string;
  /**
   * Sort direction (asc or desc).
   */
  sortDirection?: string;
  /**
   * Filter to apply.
   */
  filter?: string;
};

/**
 * Options for creating a product.
 */
export type CreateProductOptions = {
  /**
   * Name of the product.
   */
  name: string;
  /**
   * Description of the product.
   */
  description?: string;
  /**
   * Price of the product.
   */
  price: number;
  /**
   * Category ID of the product.
   */
  categoryId?: string;
};

/**
 * Options for updating a product.
 */
export type UpdateProductOptions = {
  /**
   * ID of the product to update.
   */
  id: string;
  /**
   * Name of the product.
   */
  name?: string;
  /**
   * Description of the product.
   */
  description?: string;
  /**
   * Price of the product.
   */
  price?: number;
  /**
   * Category ID of the product.
   */
  categoryId?: string;
};

/**
 * Options for deleting a product.
 */
export type DeleteProductOptions = {
  /**
   * ID of the product to delete.
   */
  id: string;
};

/**
 * Options for getting a product.
 */
export type GetProductOptions = {
  /**
   * ID of the product to get.
   */
  id: string;
};

/**
 * Options for listing product categories.
 */
export type ListProductCategoriesOptions = {
  /**
   * Maximum number of product categories to return.
   */
  limit?: number;
  /**
   * Number of product categories to skip.
   */
  offset?: number;
  /**
   * Field to sort by.
   */
  sortBy?: string;
  /**
   * Sort direction (asc or desc).
   */
  sortDirection?: string;
  /**
   * Filter to apply.
   */
  filter?: string;
};

/**
 * Options for creating a product category.
 */
export type CreateProductCategoryOptions = {
  /**
   * Name of the product category.
   */
  name: string;
  /**
   * Description of the product category.
   */
  description: string;
};

/**
 * Options for updating a product category.
 */
export type UpdateProductCategoryOptions = {
  /**
   * ID of the product category to update.
   */
  id: string;
  /**
   * Name of the product category.
   */
  name?: string;
  /**
   * Description of the product category.
   */
  description?: string;
};

/**
 * Options for deleting a product category.
 */
export type DeleteProductCategoryOptions = {
  /**
   * ID of the product category to delete.
   */
  id: string;
};

/**
 * Options for getting a product category.
 */
export type GetProductCategoryOptions = {
  /**
   * ID of the product category to get.
   */
  id: string;
};