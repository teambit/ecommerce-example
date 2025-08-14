import { SymphonyPlatformAspect, type SymphonyPlatformNode } from '@bitdev/symphony.symphony-platform';
import { SportsShoesPlatformAspect, type SportsShoesPlatformNode } from '@shop-online/sports-shoes-platform.sports-shoes-platform';
import { SearchAspect, type SearchNode, SearchItem } from '@shop-online/search.search';
import { ShoppingCartAspect, type ShoppingCartNode } from '@shop-online/shopping-cart.shopping-cart';
import { Product , PlainProduct } from '@shop-online/products.entities.product';
import { ProductCategory, PlainProductCategory } from '@shop-online/products.entities.product-category';
import { getModelForClass } from '@typegoose/typegoose';
import type { ProductsConfig } from './products-config.js';
import { productsGqlSchema } from './products.graphql.js'
import { ProductRepository } from './product-repository.js';
import { ProductCategoryRepository } from './product-category-repository.js';
import { ProductModel, productModelMock } from './product.model.js';
import { ProductCategoryModel, productCategoryModelMock } from './product-category.model.js';
import { ListProductsOptions, CreateProductOptions, UpdateProductOptions, DeleteProductOptions, GetProductOptions, ListProductCategoriesOptions, CreateProductCategoryOptions, UpdateProductCategoryOptions, DeleteProductCategoryOptions, GetProductCategoryOptions } from './products-options.js';
import type { User } from './user.type.js';

export class ProductsNode {
  constructor(
    private productsConfig: ProductsConfig,
    private symphonyPlatform: SymphonyPlatformNode,
    private sportsShoesPlatform: SportsShoesPlatformNode,
    private search: SearchNode,
    private shoppingCart: ShoppingCartNode,
    private productRepository: ProductRepository,
    private productCategoryRepository: ProductCategoryRepository,
  ) {}

  /**
   * Lists products based on the provided options.
   * @param options - Options for listing products, including limit, offset, and filters.
   * @param user - The user requesting the list of products.
   * @returns An array of products.
   */
  async listProducts(options?: ListProductsOptions, user?: User): Promise<Product[]> {
    const products = await this.productRepository.listProducts(options);
    return products.map(product => Product.from(product as PlainProduct));
  }

  /**
   * Retrieves a single product based on the provided options.
   * @param options - Options for retrieving a product, including the product ID.
   * @param user - The user requesting the product.
   * @returns The requested product, or null if not found.
   */
  async getProduct(options: GetProductOptions, user?: User): Promise<Product | null> {
    const product = await this.productRepository.getProduct(options.id);
    return product ? Product.from(product as PlainProduct) : null;
  }

  /**
   * Creates a new product.
   * @param options - Options for creating a product, including name, description, and price.
   * @param user - The user creating the product.
   * @returns The newly created product.
   */
  async createProduct(options: CreateProductOptions, user: User): Promise<Product> {
    const product = await this.productRepository.createProduct(options);
    return Product.from(product as PlainProduct);
  }

  /**
   * Updates an existing product.
   * @param options - Options for updating a product, including the product ID and updated properties.
   * @param user - The user updating the product.
   * @returns The updated product.
   */
  async updateProduct(options: UpdateProductOptions, user: User): Promise<Product> {
    const product = await this.productRepository.updateProduct(options);
    return Product.from(product as PlainProduct);
  }

  /**
   * Deletes a product.
   * @param options - Options for deleting a product, including the product ID.
   * @param user - The user deleting the product.
   * @returns The deleted product.
   */
  async deleteProduct(options: DeleteProductOptions, user: User): Promise<Product> {
    const product = await this.productRepository.deleteProduct(options.id);
    return Product.from(product as PlainProduct);
  }

  /**
   * Lists product categories based on the provided options.
   * @param options - Options for listing product categories, including limit, offset, and filters.
   * @param user - The user requesting the list of product categories.
   * @returns An array of product categories.
   */
  async listProductCategories(options?: ListProductCategoriesOptions, user?: User): Promise<ProductCategory[]> {
    const productCategories = await this.productCategoryRepository.listProductCategories(options);
    return productCategories.map(category => ProductCategory.from(category as PlainProductCategory));
  }

  /**
   * Retrieves a single product category based on the provided options.
   * @param options - Options for retrieving a product category, including the category ID.
   * @param user - The user requesting the product category.
   * @returns The requested product category, or null if not found.
   */
  async getProductCategory(options: GetProductCategoryOptions, user?: User): Promise<ProductCategory | null> {
    const productCategory = await this.productCategoryRepository.getProductCategory(options.id);
    return productCategory ? ProductCategory.from(productCategory as PlainProductCategory) : null;
  }

  /**
   * Creates a new product category.
   * @param options - Options for creating a product category, including name and description.
   * @param user - The user creating the product category.
   * @returns The newly created product category.
   */
  async createProductCategory(options: CreateProductCategoryOptions, user: User): Promise<ProductCategory> {
    const productCategory = await this.productCategoryRepository.createProductCategory(options);
    return ProductCategory.from(productCategory as PlainProductCategory);
  }

  /**
   * Updates an existing product category.
   * @param options - Options for updating a product category, including the category ID and updated properties.
   * @param user - The user updating the product category.
   * @returns The updated product category.
   */
  async updateProductCategory(options: UpdateProductCategoryOptions, user: User): Promise<ProductCategory> {
    const productCategory = await this.productCategoryRepository.updateProductCategory(options);
    return ProductCategory.from(productCategory as PlainProductCategory);
  }

  /**
   * Deletes a product category.
   * @param options - Options for deleting a product category, including the category ID.
   * @param user - The user deleting the product category.
   * @returns The deleted product category.
   */
  async deleteProductCategory(options: DeleteProductCategoryOptions, user: User): Promise<ProductCategory> {
    const productCategory = await this.productCategoryRepository.deleteProductCategory(options.id);
    return ProductCategory.from(productCategory as PlainProductCategory);
  }

  static dependencies = [SymphonyPlatformAspect, SportsShoesPlatformAspect, SearchAspect, ShoppingCartAspect];

  static async provider(
    [symphonyPlatform, sportsShoesPlatform, search, shoppingCart]: [SymphonyPlatformNode,SportsShoesPlatformNode,SearchNode,ShoppingCartNode],
    config: ProductsConfig,
  ) {
    const productModel = getModelForClass(ProductModel);
    const productCategoryModel = getModelForClass(ProductCategoryModel);
    const productRepository = new ProductRepository(productModel);
    const productCategoryRepository = new ProductCategoryRepository(productCategoryModel);
    const products = new ProductsNode(config, symphonyPlatform, sportsShoesPlatform, search, shoppingCart, productRepository, productCategoryRepository);

    const gqlSchema = productsGqlSchema(products);

    symphonyPlatform.registerBackendServer([
      {
        gql: gqlSchema,
      }
    ]);

    symphonyPlatform.registerOnStart(async () => {
      const existingProducts = await productModel.find().limit(1);
      const hasProducts = Boolean(existingProducts.length);

      if (!hasProducts) {
        await productModel.insertMany(productModelMock);
      }

      const existingCategories = await productCategoryModel.find().limit(1);
      const hasCategories = Boolean(existingCategories.length);

      if (!hasCategories) {
        await productCategoryModel.insertMany(productCategoryModelMock);
      }
    });

    search.registerSearchType([{
      name: 'products',
      listItems: (): SearchItem[] => {
        return productModelMock.map(product => ({
          name: product.name,
          title: product.name,
          description: product.description,
          link: `/products/${product.id}`,
          imageUrl: product.imageUrls[0],
          type: 'product',
          entityId: product.id,
          labels: ['product']
        }))
      }
    }]);

    return products;
  }
}

export default ProductsNode;