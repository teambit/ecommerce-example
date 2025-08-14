import { Product } from './product.js';

describe('Product', () => {
  it('should create a Product from a plain object', () => {
    const plainProduct = {
      id: '123',
      name: 'Test Product',
      description: 'A test product',
      price: 20,
      imageUrl: 'http://example.com/image.jpg',
      categoryId: 'test'
    };
    const product = Product.from(plainProduct);
    expect(product).toBeInstanceOf(Product);
    expect(product.id).toBe('123');
    expect(product.name).toBe('Test Product');
  });

  it('should serialize a Product to a plain object', () => {
    const product = new Product(
      '123',
      'Test Product',
      'A test product',
      20,
      'http://example.com/image.jpg',
      'test'
    );
    const plainProduct = product.toObject();
    expect(plainProduct).toEqual({
      id: '123',
      name: 'Test Product',
      description: 'A test product',
      price: 20,
      imageUrl: 'http://example.com/image.jpg',
      categoryId: 'test'
    });
  });
});