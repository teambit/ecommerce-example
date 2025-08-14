import { ReturnModelType } from '@typegoose/typegoose';
import { ProductModel } from './product.model.js';
import { CreateProductOptions, UpdateProductOptions } from './products-options.js';

export class ProductRepository {
  constructor(private productModel: ReturnModelType<typeof ProductModel>) {}

  /**
   * create a new product in the store.
   */
  async createProduct(options: CreateProductOptions): Promise<ProductModel> {
    const id = crypto.randomUUID();
    const imageUrls = [
      "https://images.unsplash.com/photo-1584293485045-3b38c835789c?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1579041925269-c0e75d501785?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1530136109162-e521efb90a27?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwzfHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3",
    ];
    const res = await this.productModel.create({
      id,
      name: options.name,
      description: options.description,
      price: options.price,
      categoryId: options.categoryId,
      imageUrls,
      videoUrls: [],
      variants: [],
    });

    return res.toObject();
  }

  /**
   * list product in the store.
   */
  async listProducts(options?: { limit?: number; offset?: number; filter?: string }): Promise<ProductModel[]> {
    const products = await this.productModel.find({}).limit(options?.limit).skip(options?.offset).sort({ _id: -1 });
    return products.map((product) => product.toObject());
  }

  /**
   * Get product by ID.
   */
  async getProduct(id: string): Promise<ProductModel | null> {
    const product = await this.productModel.findOne({ id });
    return product ? product.toObject() : null;
  }

  /**
   * Update an existing product.
   */
  async updateProduct(options: UpdateProductOptions): Promise<ProductModel> {
    const product = await this.productModel.findOneAndUpdate({ id: options.id }, {
      name: options.name,
      description: options.description,
      price: options.price,
      categoryId: options.categoryId,
    }, { new: true }); // new: true returns the modified document

    if (!product) {
      throw new Error(`Product with id ${options.id} not found`);
    }

    return product.toObject();
  }

  /**
   * Delete a product from the store.
   */
  async deleteProduct(id: string): Promise<ProductModel> {
    const product = await this.productModel.findOneAndDelete({ id });

    if (!product) {
      throw new Error(`Product with id ${id} not found`);
    }

    return product.toObject();
  }
}