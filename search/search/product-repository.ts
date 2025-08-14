import { ReturnModelType } from '@typegoose/typegoose';
import { ProductModel } from './product.model.js';

export type CreateProductOptions = {
  productName: string;
};

export class ProductRepository {
  constructor(private productModel: ReturnModelType<typeof ProductModel>) { }

  /**
   * create a new product in the store.
   */
  async createProduct(options: CreateProductOptions): Promise<ProductModel> {
    const id = crypto.randomUUID();
    const res = await this.productModel.create({
      id,
      productName: options.productName,
    });

    return res.toObject();
  }

  /**
   * list product in the store.
   */
  async listProducts(): Promise<ProductModel[]> {
    const products = await this.productModel.find({}).sort({ _id: -1 });
    return products.map((product) => product.toObject());
  }

  async searchProducts(query: string, limit: number, offset: number): Promise<ProductModel[]> {
    const products = await this.productModel.find(
      { $text: { $search: query } },
      { score: { $meta: "textScore" } }
    )
      .sort({ score: { $meta: "textScore" } })
      .skip(offset)
      .limit(limit)
      .lean();
    return products;
  }
}