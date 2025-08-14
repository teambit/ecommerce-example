import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { useAuth } from '@shop-online/sports-shoes-platform.hooks.use-auth';
import { useGetProduct } from '@shop-online/products.hooks.use-products';
import { Product } from '@shop-online/products.entities.product';
import { InventoryItem } from '@shop-online/inventory.entities.inventory-item';
import styles from './create-inventory-item.module.scss';
import { CreateInventoryItemFormType } from './create-inventory-item-form-type.js';

export type CreateInventoryItemProps = {
  /**
   * Optional product ID to pre-fill the form
   */
  productId?: string;
  /**
   * Optional callback function called after successful inventory item creation
   */
  onSuccess?: (inventoryItem: InventoryItem) => void;
  /**
   * Optional callback function called when canceling the creation process
   */
  onCancel?: () => void;
  /**
   * Additional class name for the component
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function CreateInventoryItem({
  productId = '',
  onSuccess,
  onCancel,
  className,
  style
}: CreateInventoryItemProps) {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<CreateInventoryItemFormType>({
    productId: productId || '',
    name: '',
    description: '',
    price: 0,
    stockLevel: 0,
    location: '',
    reorderLevel: 5,
    supplierId: ''
  });

  // Fetch product details if productId is provided
  const { product, loading: productLoading } = useGetProduct({
    id: formData.productId || '0'
  });

  // Update form data when product is loaded
  useEffect(() => {
    if (product && formData.productId) {
      setFormData(prevData => ({
        ...prevData,
        name: product.name,
        description: product.description || '',
        price: product.price
      }));
    }
  }, [product, formData.productId]);

  // Redirect unauthorized users
  useEffect(() => {
    if (!authLoading && (!user || !user.roles?.includes('admin'))) {
      navigate('/login', { state: { from: '/inventory' } });
    }
  }, [user, authLoading, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    let parsedValue: string | number = value;
    if (name === 'price' || name === 'stockLevel' || name === 'reorderLevel') {
      parsedValue = parseFloat(value) || 0;
    }
    
    setFormData({
      ...formData,
      [name]: parsedValue
    });
  };

  const handleProductSearch = async () => {
    // This would typically connect to a product lookup function
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    
    try {
      if (!formData.productId) {
        throw new Error('Product ID is required');
      }
      
      if (formData.stockLevel < 0) {
        throw new Error('Stock level cannot be negative');
      }

      // Call API to create inventory item
      // This would be replaced with a real API call using a hook
      const newInventoryItem = InventoryItem.from({
        id: `inv-${Date.now()}`,
        productId: formData.productId,
        name: formData.name,
        description: formData.description,
        price: formData.price,
        stockLevel: formData.stockLevel,
        location: formData.location,
        reorderLevel: formData.reorderLevel,
        supplierId: formData.supplierId
      });

      setSuccessMessage('Inventory item created successfully!');
      
      // Call onSuccess callback if provided
      if (onSuccess) {
        onSuccess(newInventoryItem);
      }
      
      // Reset form after successful submission
      setFormData({
        productId: '',
        name: '',
        description: '',
        price: 0,
        stockLevel: 0,
        location: '',
        reorderLevel: 5,
        supplierId: ''
      });
      
      // Redirect to inventory page after a delay
      setTimeout(() => {
        navigate('/inventory');
      }, 2000);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while creating the inventory item');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/inventory');
    }
  };

  if (authLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Verifying authentication...</p>
      </div>
    );
  }

  if (!user || !user.roles?.includes('admin')) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className={classNames(styles.createInventoryItem, className)} style={style}>
      <div className={styles.header}>
        <h1>Create New Inventory Item</h1>
        <p>Add a new product to your inventory management system</p>
      </div>
      
      {error && <div className={styles.error}>{error}</div>}
      {successMessage && <div className={styles.success}>{successMessage}</div>}
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="productId">Product ID *</label>
          <div className={styles.inputWithButton}>
            <input
              id="productId"
              name="productId"
              type="text"
              value={formData.productId}
              onChange={handleInputChange}
              required
              placeholder="Enter product ID"
            />
            <button 
              type="button" 
              className={styles.searchButton}
              onClick={handleProductSearch}
              disabled={!formData.productId}
            >
              Search
            </button>
          </div>
        </div>

        {productLoading && formData.productId && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Loading product details...</p>
          </div>
        )}
        
        <div className={styles.formGroup}>
          <label htmlFor="name">Product Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleInputChange}
            required
            placeholder="Product name"
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Product description"
            rows={3}
          />
        </div>
        
        <div className={styles.twoColumns}>
          <div className={styles.formGroup}>
            <label htmlFor="price">Price ($) *</label>
            <input
              id="price"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleInputChange}
              required
              min="0"
              step="0.01"
              placeholder="0.00"
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="stockLevel">Quantity in Stock *</label>
            <input
              id="stockLevel"
              name="stockLevel"
              type="number"
              value={formData.stockLevel}
              onChange={handleInputChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
        </div>
        
        <div className={styles.twoColumns}>
          <div className={styles.formGroup}>
            <label htmlFor="location">Storage Location *</label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleInputChange}
              required
              placeholder="e.g., Warehouse A, Shelf B3"
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="reorderLevel">Reorder Level *</label>
            <input
              id="reorderLevel"
              name="reorderLevel"
              type="number"
              value={formData.reorderLevel}
              onChange={handleInputChange}
              required
              min="0"
              placeholder="Minimum quantity before reordering"
            />
          </div>
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="supplierId">Supplier ID</label>
          <input
            id="supplierId"
            name="supplierId"
            type="text"
            value={formData.supplierId}
            onChange={handleInputChange}
            placeholder="Enter supplier ID"
          />
        </div>
        
        <div className={styles.formActions}>
          <button 
            type="button" 
            className={styles.cancelButton}
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating...' : 'Create Inventory Item'}
          </button>
        </div>
      </form>
    </div>
  );
}