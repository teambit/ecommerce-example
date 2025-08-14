import { ProductCategory } from './product-category.js';

describe('ProductCategory', () => {
  it('should create a ProductCategory instance from a plain object', () => {
    const plainCategory = {
      id: '123',
      name: 'Running Shoes',
      description: 'High-performance shoes',
      imageUrl: 'https://example.com/image.jpg',
    };
    const productCategory = ProductCategory.from(plainCategory);
    expect(productCategory).toBeInstanceOf(ProductCategory);
    expect(productCategory.id).toBe('123');
  });

  it('should serialize a ProductCategory instance into a plain object', () => {
    const productCategory = new ProductCategory(
      '456',
      'Basketball Shoes',
      'Shoes for basketball',
      'https://example.com/basketball.jpg'
    );
    const plainCategory = productCategory.toObject();
    expect(plainCategory).toEqual({
      id: '456',
      name: 'Basketball Shoes',
      description: 'Shoes for basketball',
      imageUrl: 'https://example.com/basketball.jpg',
    });
  });

  it('should create a ProductCategory instance without imageUrl', () => {
    const plainCategory = {
      id: '789',
      name: 'Training Shoes',
      description: 'Shoes for training',
    };
    const productCategory = ProductCategory.from(plainCategory);
    expect(productCategory).toBeInstanceOf(ProductCategory);
    expect(productCategory.imageUrl).toBeUndefined();
  });
});