import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetProduct } from '@shop-online/products.hooks.use-products';
import { ImageSlider } from '@shop-online/products.ui.image-slider';
import { Price } from '@shop-online/products.ui.price';
import { RelatedProducts } from '@shop-online/products.sections.related-products';
import { Button } from '@shop-online/design.actions.button';
import { Badge } from '@shop-online/design.content.badge';
import { Heading } from '@shop-online/design.typography.heading';
import { Paragraph } from '@shop-online/design.typography.paragraph';
import { PageLayout } from '@shop-online/design.layouts.page-layout';
import classNames from 'classnames';
import styles from './product-details-page.module.scss';

export type TabItem = {
  /**
   * Unique identifier for the tab
   */
  id: string;
  
  /**
   * Display label for the tab
   */
  label: string;
  
  /**
   * Component to render when tab is active
   */
  component: React.ComponentType<{ product: any }>;
  
  /**
   * Optional icon component for the tab
   */
  icon?: React.ComponentType;
};

export type ProductDetailsPageProps = {
  /**
   * Optional product ID to override the one from URL params
   */
  productId?: string;
  
  /**
   * Additional tabs to display in the product details
   */
  tabs?: TabItem[];
  
  /**
   * Additional class name for custom styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function ProductDetailsPage({ 
  productId: propProductId,
  tabs = [],
  className,
  style
}: ProductDetailsPageProps) {
  const params = useParams();
  const navigate = useNavigate();
  const id = propProductId || params.productId;
  const [activeTabId, setActiveTabId] = useState(tabs.length > 0 ? tabs[0].id : '');
  
  // Fetch product data
  const { product, loading, error } = useGetProduct({ id: id || '' });
  
  // Handle adding product to cart
  const handleAddToCart = () => {
    if (product) {
      // Implementation would depend on shopping cart component API
      console.log('Added to cart:', product);
    }
  };
  
  // Navigate to product page when a related product is clicked
  const handleProductClick = (relatedProduct: any) => {
    navigate(`/products/${relatedProduct.id}`);
  };
  
  // Generate navigation tabs including the details tab and any additional tabs
  const navigationTabs = [
    {
      id: 'details',
      label: 'Details',
      component: () => null
    },
    ...tabs.map(tab => ({
      id: tab.id,
      label: tab.label,
      component: () => null
    }))
  ];
  
  // Prepare page title
  const pageTitle = product ? `${product.name} | Shop Online` : 'Product Details';
  
  // Render active tab content
  const renderTabContent = () => {
    if (activeTabId === 'details' || !activeTabId) {
      return null; // Details content is already in the main section
    }
    
    const activeTab = tabs.find(tab => tab.id === activeTabId);
    if (activeTab && product) {
      const TabComponent = activeTab.component;
      return (
        <div className={styles.tabContent}>
          <TabComponent product={product} />
        </div>
      );
    }
    
    return null;
  };
  
  if (loading) {
    return (
      <PageLayout title="Loading Product..." className={styles.loadingPage}>
        <div className={styles.loadingContainer}>
          <Heading level={2}>Loading product details...</Heading>
        </div>
      </PageLayout>
    );
  }
  
  if (error || !product) {
    return (
      <PageLayout title="Product Not Found" className={styles.errorPage}>
        <div className={styles.errorContainer}>
          <Heading level={2}>Product Not Found</Heading>
          <Paragraph>
            Sorry, we couldn&apos;t find the product you&apos;re looking for.
          </Paragraph>
          <Button onClick={() => navigate('/products')}>
            Browse All Products
          </Button>
        </div>
      </PageLayout>
    );
  }
  
  // Create mock image array (in a real app this would come from the product)
  const productImages = product.imageUrl ? 
    [product.imageUrl] : 
    ['https://example.com/product-placeholder.jpg'];
  
  return (
    <PageLayout
      title={pageTitle}
      description={product.description}
      navigationTabs={navigationTabs as any}
      defaultActiveTabId={activeTabId}
      onNavigationChange={setActiveTabId}
      className={classNames(styles.productDetailsPage, className)}
      contentClassName={styles.productContent}
      style={style}
    >
      <div className={styles.productContainer}>
        <div className={styles.productMedia}>
          <ImageSlider 
            images={productImages} 
            alt={product.name} 
            className={styles.productImages}
          />
        </div>
        
        <div className={styles.productInfo}>
          <div className={styles.productHeader}>
            <Badge label="In Stock" color="success" className={styles.stockBadge} />
            <Heading level={1} className={styles.productName}>{product.name}</Heading>
          </div>
          
          <div className={styles.priceContainer}>
            <Price 
              price={product.price} 
              currency="USD" 
              className={styles.productPrice} 
            />
          </div>
          
          <div className={styles.description}>
            <Paragraph>{product.description}</Paragraph>
          </div>
          
          <div className={styles.actions}>
            <Button 
              appearance="primary" 
              onClick={handleAddToCart}
              className={styles.addToCartButton}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
      
      {renderTabContent()}
      
      <div className={styles.relatedProductsSection}>
        <RelatedProducts 
          product={product} 
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
        />
      </div>
    </PageLayout>
  );
}