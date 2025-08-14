import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@shop-online/design.layouts.page-layout';
import { TextInput } from '@shop-online/design.inputs.text-input';
import { SelectList, Option } from '@shop-online/design.inputs.select-list';
import { useAuth } from '@shop-online/sports-shoes-platform.hooks.use-auth';
import { useCreateProduct } from '@shop-online/products.hooks.use-products';
import { useProductCategories } from '@shop-online/products.hooks.use-product-categories';
import classNames from 'classnames';
import styles from './create-product.module.scss';

/**
 * Props for the CreateProduct component
 */
export type CreateProductProps = {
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
 * Admin component for creating new products.
 * Requires admin authentication to access.
 */
export function CreateProduct({ className, style }: CreateProductProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [createProduct, { loading: createLoading, error: createError }] = useCreateProduct();
  const { data: categoriesData, loading: categoriesLoading, error: categoriesError } = useProductCategories();
  
  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [formError, setFormError] = useState('');
  
  // Check if user is authenticated and has admin role
  useEffect(() => {
    if (user && !user.roles?.includes('admin')) {
      navigate('/products');
    }
  }, [user, navigate]);
  
  // Convert categories to options format for select list
  const categoryOptions: Option[] = categoriesData?.listProductCategories?.map((category) => ({
    value: category.id,
    label: category.name
  })) || [];
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    
    // Validate form
    if (!name || !description || !price || !categoryId) {
      setFormError('Please fill all required fields');
      return;
    }
    
    try {
      // Convert price to number
      const numericPrice = parseFloat(price);
      // eslint-disable-next-line no-restricted-globals
      if (isNaN(numericPrice)) {
        setFormError('Price must be a valid number');
        return;
      }
      
      // Create product
      await createProduct({
        name,
        description,
        price: numericPrice,
        categoryId
      });
      
      // Navigate to products page after successful creation
      navigate('/products');
    } catch (error) {
      setFormError('Failed to create product. Please try again.');
      // eslint-disable-next-line no-console
      console.error('Create product error:', error);
    }
  };
  
  return (
    <PageLayout 
      title="Create New Product"
      description="Admin page for creating new products"
      className={classNames(styles.createProduct, className)}
      style={style}
    >
      <div className={styles.container}>
        <h1 className={styles.title}>Create New Product</h1>
        
        {/* Admin access check */}
        {!user && (
          <div className={styles.authError}>
            Please log in to access this page.
          </div>
        )}
        
        {user && !user.roles?.includes('admin') && (
          <div className={styles.authError}>
            You need admin permissions to access this page.
          </div>
        )}
        
        {user && user.roles?.includes('admin') && (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <TextInput
                label="Product Name"
                value={name}
                onChange={(value) => setName(value)}
                required
                placeholder="Enter product name"
              />
            </div>
            
            <div className={styles.formGroup}>
              <TextInput
                label="Description"
                value={description}
                onChange={(value) => setDescription(value)}
                required
                placeholder="Enter product description"
              />
            </div>
            
            <div className={styles.formGroup}>
              <TextInput
                label="Price"
                type="number"
                value={price}
                onChange={(value) => setPrice(value)}
                required
                placeholder="Enter product price"
              />
            </div>
            
            <div className={styles.formGroup}>
              <TextInput
                label="Image URL"
                value={imageUrl}
                onChange={(value) => setImageUrl(value)}
                placeholder="Enter product image URL"
              />
            </div>
            
            <div className={styles.formGroup}>
              <SelectList
                label="Category"
                options={categoryOptions}
                value={categoryId}
                onChange={(value) => setCategoryId(value)}
                required
                placeholder="Select product category"
                disabled={categoriesLoading}
              />
              {categoriesLoading && <div className={styles.loadingText}>Loading categories...</div>}
              {categoriesError && <div className={styles.errorText}>Failed to load categories</div>}
            </div>
            
            {formError && <div className={styles.errorMessage}>{formError}</div>}
            {createError && <div className={styles.errorMessage}>Error creating product: {createError.message}</div>}
            
            <div className={styles.actions}>
              <button 
                type="button" 
                className={styles.cancelButton}
                onClick={() => navigate('/products')}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className={styles.submitButton}
                disabled={createLoading}
              >
                {createLoading ? 'Creating...' : 'Create Product'}
              </button>
            </div>
          </form>
        )}
      </div>
    </PageLayout>
  );
}