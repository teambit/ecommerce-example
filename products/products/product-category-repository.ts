import { ReturnModelType } from '@typegoose/typegoose';
import { ProductCategoryModel } from './product-category.model.js';
import { CreateProductCategoryOptions, UpdateProductCategoryOptions } from './products-options.js';

export class ProductCategoryRepository {
  constructor(private productCategoryModel: ReturnModelType<typeof ProductCategoryModel>) {}

  /**
   * create a new product category in the store.
   */
  async createProductCategory(options: CreateProductCategoryOptions): Promise<ProductCategoryModel> {
    const id = crypto.randomUUID();
    const res = await this.productCategoryModel.create({
      id,
      name: options.name,
      description: options.description,
    });

    return res.toObject();
  }

  /**
   * list product categories in the store.
   */
  async listProductCategories(options?: { limit?: number; offset?: number; filter?: string }): Promise<ProductCategoryModel[]> {
    const productCategories = await this.productCategoryModel.find({}).limit(options?.limit).skip(options?.offset).sort({ _id: -1 });
    return productCategories.map((productCategory) => productCategory.toObject());
  }

  /**
   * Get product category by ID.
   */
  async getProductCategory(id: string): Promise<ProductCategoryModel | null> {
    const productCategory = await this.productCategoryModel.findOne({ id });
    return productCategory ? productCategory.toObject() : null;
  }

  /**
   * Update an existing product category.
   */
  async updateProductCategory(options: UpdateProductCategoryOptions): Promise<ProductCategoryModel> {
    const productCategory = await this.productCategoryModel.findOneAndUpdate({ id: options.id }, {
      name: options.name,
      description: options.description,
    }, { new: true }); // new: true returns the modified document

    if (!productCategory) {
      throw new Error(`ProductCategory with id ${options.id} not found`);
    }

    return productCategory.toObject();
  }

  /**
   * Delete a product category from the store.
   */
  async deleteProductCategory(id: string): Promise<ProductCategoryModel> {
    const productCategory = await this.productCategoryModel.findOneAndDelete({ id });

    if (!productCategory) {
      throw new Error(`ProductCategory with id ${id} not found`);
    }

    return productCategory.toObject();
  }
}