import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CategoryNavigation } from '@shop-online/products.ui.category-navigation';
import { ProductList } from '@shop-online/products.ui.product-list';
import { useListProducts } from '@shop-online/products.hooks.use-products';
import { Product } from '@shop-online/products.entities.product';
import { PageLayout } from '@shop-online/design.layouts.page-layout';
import classNames from 'classnames';
import styles from './product-catalog-page.module.scss';
import { mockCategories } from './mock-data.js';

export type ProductCatalogPageProps = {
  /**
   * Custom className for styling
   */
  className?: string;
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
};

export function ProductCatalogPage({ className, style }: ProductCatalogPageProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeCategoryId, setActiveCategoryId] = useState<string>('');
  const [searchFilter, setSearchFilter] = useState<string>('');
  
  // Extract category ID from URL query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryId = params.get('category');
    if (categoryId) {
      setActiveCategoryId(categoryId);
    }
    
    const filter = params.get('q');
    if (filter) {
      setSearchFilter(filter);
    }
  }, [location.search]);

  // Get products using the hook
  const { products, loading, error } = useListProducts({
    filter: searchFilter,
    limit: 12
  });
  
  // Handle category selection
  const handleCategoryClick = (category: any) => {
    setActiveCategoryId(category.id);
    
    // Update URL with selected category
    const params = new URLSearchParams(location.search);
    params.set('category', category.id);
    navigate({
      pathname: location.pathname,
      search: params.toString()
    });
  };
  
  // Handle product click
  const handleProductClick = (product: Product) => {
    navigate(`/products/${product.id}`);
  };
  
  // Handle add to cart
  const handleAddToCart = (product: Product) => {
    // Integration with cart would happen here
    console.log('Adding to cart:', product.name);
  };

  return (
    <PageLayout 
      title="Product Catalog"
      description="Browse our collection of latest products"
      className={classNames(styles.catalogPage, className)}
      style={style}
    >
      <div className={styles.container}>
        <aside className={styles.sidebar}>
          <h2 className={styles.categoryTitle}>Categories</h2>
          <CategoryNavigation 
            categories={mockCategories}
            orientation="vertical"
            activeCategoryId={activeCategoryId}
            onCategoryClick={handleCategoryClick}
            className={styles.categoryNav}
          />
        </aside>
        
        <main className={styles.mainContent}>
          <div className={styles.headerSection}>
            <h1 className={styles.pageTitle}>
              {activeCategoryId 
                ? `${mockCategories.find(c => c.id === activeCategoryId)?.name || 'Products'}`
                : 'All Products'}
            </h1>
            {searchFilter && (
              <p className={styles.searchInfo}>
                Showing results for: <span className={styles.searchTerm}>{searchFilter}</span>
              </p>
            )}
          </div>
          
          <ProductList
            products={products}
            loading={loading}
            error={error?.message}
            categoryId={activeCategoryId}
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
            columns={3}
            className={styles.productList}
          />
        </main>
      </div>
    </PageLayout>
  );
}