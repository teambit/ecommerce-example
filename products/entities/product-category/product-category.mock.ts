import { v4 as uuidv4 } from 'uuid';
import { ProductCategory } from './product-category.js';
import { PlainProductCategory } from './product-category-type.js';

/**
 * Creates mock product categories for development and testing.
 * @param override - Optional partial override for the category properties.
 * @returns An array of ProductCategory instances.
 */
export function mockProductCategories(override?: Partial<PlainProductCategory>[]): ProductCategory[] {
  const defaultCategories: PlainProductCategory[] = [
    {
      id: uuidv4(),
      name: 'Running Shoes',
      description: 'High-performance shoes designed for running and jogging',
      imageUrl: 'https://example.com/images/running-shoes.jpg'
    },
    {
      id: uuidv4(),
      name: 'Basketball Shoes',
      description: 'Shoes designed for optimal performance on the basketball court',
      imageUrl: 'https://example.com/images/basketball-shoes.jpg'
    },
    {
      id: uuidv4(),
      name: 'Soccer Cleats',
      description: 'Specialized footwear for soccer players',
      imageUrl: 'https://example.com/images/soccer-cleats.jpg'
    },
    {
      id: uuidv4(),
      name: 'Training Shoes',
      description: 'Versatile shoes for various workout activities',
      imageUrl: 'https://example.com/images/training-shoes.jpg'
    }
  ];

  if (override) {
    return override.map((item, index) => {
      const mergedCategory = { ...defaultCategories[index % defaultCategories.length], ...item };
      return ProductCategory.from(mergedCategory);
    });
  }

  return defaultCategories.map(category => ProductCategory.from(category));
}

/**
 * Creates a single mock product category for development and testing.
 * @param override - Optional partial override for the category properties.
 * @returns A ProductCategory instance.
 */
export function mockProductCategory(override?: Partial<PlainProductCategory>): ProductCategory {
  const defaultCategory: PlainProductCategory = {
    id: override?.id || uuidv4(),
    name: 'Running Shoes',
    description: 'High-performance shoes designed for running and jogging',
    imageUrl: 'https://example.com/images/running-shoes.jpg'
  };

  return ProductCategory.from({ ...defaultCategory, ...override });
}