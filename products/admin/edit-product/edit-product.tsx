import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageLayout } from '@shop-online/design.layouts.page-layout';
import { TextInput } from '@shop-online/design.inputs.text-input';
import { SelectList } from '@shop-online/design.inputs.select-list';
import { useGetProduct, useUpdateProduct } from '@shop-online/products.hooks.use-products';
import { useProductCategories } from '@shop-online/products.hooks.use-product-categories';
import { useAuth } from '@shop-online/sports-shoes-platform.hooks.use-auth';
import styles from './edit-product.module.scss';

/**
 * Component for editing an existing product in the admin panel
 */
export function EditProduct() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Authentication check
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('admin');

  // Get product data
  const { product, loading: productLoading, error: productError } = useGetProduct({
    id: productId || ''
  });

  // Get product categories for dropdown
  const { data: categoriesData, loading: categoriesLoading } = useProductCategories();
  const categories = categoriesData?.listProductCategories || [];

  // Update product mutation
  const [updateProduct, { loading: updateLoading, error: updateError }] = useUpdateProduct();

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    categoryId: ''
  });

  // Populate form with product data when loaded
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        imageUrl: product.imageUrl,
        categoryId: product.categoryId
      });
    }
  }, [product]);

  // Handle input changes
  const handleInputChange = (field: string) => (value: string) => {
    setFormData({ ...formData, [field]: value });
    // Clear previous messages
    setFormError('');
    setSuccessMessage('');
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!formData.name || !formData.price || !formData.categoryId) {
      setFormError('Please fill in all required fields');
      return;
    }

    try {
      const updatedProduct = await updateProduct({
        id: productId || '',
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        categoryId: formData.categoryId
      });

      setSuccessMessage('Product updated successfully!');
      
      // Redirect after a short delay to show success message
      setTimeout(() => {
        navigate(`/products/${productId}`);
      }, 1500);
    } catch (err) {
      setFormError('Failed to update product. Please try again.');
    }
  };

  // Format categories for select list
  const categoryOptions = categories.map(category => ({
    value: category.id,
    label: category.name
  }));

  // If not admin, redirect to product page
  if (!isAdmin) {
    return (
      <PageLayout title="Unauthorized" className={styles.pageLayout}>
        <div className={styles.unauthorizedContainer}>
          <h2>Unauthorized Access</h2>
          <p>You need admin privileges to edit products.</p>
        </div>
      </PageLayout>
    );
  }

  // Show loading state
  if (productLoading || categoriesLoading) {
    return (
      <PageLayout title="Loading Product..." className={styles.pageLayout}>
        <div className={styles.loadingContainer}>
          <p>Loading product data...</p>
        </div>
      </PageLayout>
    );
  }

  // Show error state
  if (productError || !product) {
    return (
      <PageLayout title="Product Not Found" className={styles.pageLayout}>
        <div className={styles.errorContainer}>
          <h2>Product Not Found</h2>
          <p>The product you are trying to edit does not exist or could not be loaded.</p>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={`Edit Product: ${product.name}`} className={styles.pageLayout}>
      <div className={styles.editProductContainer}>
        <h1 className={styles.title}>Edit Product</h1>
        
        {formError && <div className={styles.errorMessage}>{formError}</div>}
        {updateError && <div className={styles.errorMessage}>{updateError.message}</div>}
        {successMessage && <div className={styles.successMessage}>{successMessage}</div>}
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <TextInput
              label="Product Name"
              value={formData.name}
              onChange={handleInputChange('name')}
              required
            />
          </div>
          
          <div className={styles.formGroup}>
            <TextInput
              label="Description"
              value={formData.description}
              onChange={handleInputChange('description')}
            />
          </div>
          
          <div className={styles.formGroup}>
            <TextInput
              label="Price"
              type="number"
              value={formData.price}
              onChange={handleInputChange('price')}
              required
            />
          </div>
          
          <div className={styles.formGroup}>
            <TextInput
              label="Image URL"
              value={formData.imageUrl}
              onChange={handleInputChange('imageUrl')}
            />
          </div>
          
          <div className={styles.formGroup}>
            <SelectList
              label="Category"
              options={categoryOptions}
              value={formData.categoryId}
              onChange={handleInputChange('categoryId')}
              required
            />
          </div>
          
          <div className={styles.formActions}>
            <button 
              type="button" 
              className={styles.cancelButton}
              onClick={() => navigate(`/products/${productId}`)}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className={styles.saveButton}
              disabled={updateLoading}
            >
              {updateLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </PageLayout>
  );
}