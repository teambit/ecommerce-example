import React from 'react';
import { Link } from '@shop-online/design.navigation.link';
import { Flex } from '@shop-online/design.layouts.flex';
import { useProductCategories } from '@shop-online/products.hooks.use-product-categories';
import type { PlainProductCategory } from '@shop-online/products.entities.product-category';
import classNames from 'classnames';
import styles from './category-navigation.module.scss';

export type CategoryNavigationProps = {
  /**
   * Array of product categories to display
   */
  categories?: PlainProductCategory[];
  
  /**
   * Orientation of the navigation layout
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical';
  
  /**
   * Optional active category ID to highlight the active link
   */
  activeCategoryId?: string;
  
  /**
   * Optional base URL path for category links
   * @default '/products'
   */
  basePath?: string;
  
  /**
   * Optional callback when a category is clicked
   */
  onCategoryClick?: (category: PlainProductCategory) => void;
  
  /**
   * Additional class name for styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * Navigation component that displays a list of product categories as links
 */
export function CategoryNavigation({
  categories,
  orientation = 'horizontal',
  activeCategoryId,
  basePath = '/products',
  onCategoryClick,
  className,
  style
}: CategoryNavigationProps) {
  const { data, loading } = useProductCategories();
  
  // Use provided categories or fallback to fetched categories
  const displayCategories = categories || (data?.listProductCategories || []);
  
  if (loading && !categories) {
    return (
      <div className={styles.loading}>
        <span>Loading categories...</span>
      </div>
    );
  }
  
  const handleCategoryClick = (category: PlainProductCategory) => {
    if (onCategoryClick) {
      onCategoryClick(category);
    }
  };
  
  return (
    <Flex 
      direction={orientation === 'vertical' ? 'column' : 'row'}
      gap="var(--spacing-default)"
      className={classNames(
        styles.categoryNavigation,
        orientation === 'vertical' ? styles.vertical : styles.horizontal,
        className
      )}
      style={style}
    >
      {displayCategories.map((category) => (
        <Link
          key={category.id}
          href={`${basePath}?categoryId=${category.id}`}
          className={classNames(
            styles.categoryLink,
            activeCategoryId === category.id && styles.activeCategory
          )}
          onClick={() => handleCategoryClick(category)}
        >
          {category.name}
        </Link>
      ))}
    </Flex>
  );
}