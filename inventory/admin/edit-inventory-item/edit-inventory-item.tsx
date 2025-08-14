import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import classNames from 'classnames';
import { useInventoryItem, useUpdateInventoryItem } from '@shop-online/inventory.hooks.use-inventory';
import { useGetProduct } from '@shop-online/products.hooks.use-products';
import { useAuth } from '@shop-online/sports-shoes-platform.hooks.use-auth';
import { InventoryItem } from '@shop-online/inventory.entities.inventory-item';
import styles from './edit-inventory-item.module.scss';

export type EditInventoryItemProps = {
  /**
   * Additional class name for the component
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * Component for editing an existing inventory item
 * Requires admin authentication
 */
export function EditInventoryItem({ className, style }: EditInventoryItemProps): React.JSX.Element {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    stockLevel: 0,
    location: '',
    reorderLevel: 0,
    supplierId: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch inventory item data
  const { data: inventoryItem, loading: itemLoading, error: itemError } = useInventoryItem({ 
    id: id || '' 
  });

  // Fetch product data
  const { product, loading: productLoading } = useGetProduct({
    id: inventoryItem?.productId || ''
  });

  // Update inventory item mutation
  const { updateInventoryItem, loading: updateLoading, error: updateError } = useUpdateInventoryItem();

  // Check if user is authorized (admin)
  const isAdmin = user?.roles?.includes('admin');

  // Redirect if user is not admin
  useEffect(() => {
    if (user && !isAdmin) {
      navigate('/inventory');
    }
  }, [user, isAdmin, navigate]);

  // Populate form with inventory item data when loaded
  useEffect(() => {
    if (inventoryItem) {
      setFormData({
        name: inventoryItem.name || '',
        description: inventoryItem.description || '',
        price: inventoryItem.price || 0,
        stockLevel: inventoryItem.stockLevel || 0,
        location: inventoryItem.location || '',
        reorderLevel: inventoryItem.reorderLevel || 0,
        supplierId: inventoryItem.supplierId || '',
      });
    }
  }, [inventoryItem]);

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const numericFields = ['price', 'stockLevel', 'reorderLevel'];
    
    setFormData(prev => ({
      ...prev,
      [name]: numericFields.includes(name) ? parseFloat(value) : value
    }));
    
    // Clear error for this field if it exists
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (formData.price <= 0) {
      errors.price = 'Price must be greater than 0';
    }
    
    if (formData.stockLevel < 0) {
      errors.stockLevel = 'Stock level cannot be negative';
    }
    
    if (!formData.location.trim()) {
      errors.location = 'Location is required';
    }
    
    if (formData.reorderLevel < 0) {
      errors.reorderLevel = 'Reorder level cannot be negative';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAdmin || !id) {
      return;
    }
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await updateInventoryItem({
        id,
        name: formData.name,
        description: formData.description,
        price: formData.price,
        stockLevel: formData.stockLevel,
        supplierId: formData.supplierId,
      });
      
      setSuccessMessage('Inventory item updated successfully');
      setTimeout(() => {
        navigate('/inventory');
      }, 2000);
    } catch (error) {
      console.error('Error updating inventory item:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle cancel button
  const handleCancel = () => {
    navigate('/inventory');
  };

  if (!isAdmin) {
    return (
      <div className={classNames(styles.container, className)} style={style}>
        <div className={styles.unauthorized}>
          <h2>Unauthorized Access</h2>
          <p>You need administrator privileges to edit inventory items.</p>
        </div>
      </div>
    );
  }

  if (itemLoading || productLoading) {
    return (
      <div className={classNames(styles.container, className)} style={style}>
        <div className={styles.loading}>Loading inventory item data...</div>
      </div>
    );
  }

  if (itemError || !inventoryItem) {
    return (
      <div className={classNames(styles.container, className)} style={style}>
        <div className={styles.error}>
          <h2>Error Loading Inventory Item</h2>
          <p>{itemError?.message || 'Inventory item not found'}</p>
          <button onClick={() => navigate('/inventory')} className={styles.button}>
            Back to Inventory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={classNames(styles.container, className)} style={style}>
      <div className={styles.header}>
        <h1>Edit Inventory Item</h1>
        {product && (
          <div className={styles.productInfo}>
            <span>Product: {product.name}</span>
          </div>
        )}
      </div>

      {successMessage && (
        <div className={styles.successMessage}>{successMessage}</div>
      )}

      {updateError && (
        <div className={styles.errorMessage}>
          Error: {updateError.message || 'Failed to update inventory item'}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={classNames(styles.input, { [styles.inputError]: formErrors.name })}
            />
            {formErrors.name && <span className={styles.errorText}>{formErrors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="price">Price ($)</label>
            <input
              type="number"
              id="price"
              name="price"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              className={classNames(styles.input, { [styles.inputError]: formErrors.price })}
            />
            {formErrors.price && <span className={styles.errorText}>{formErrors.price}</span>}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className={styles.textarea}
            rows={4}
          />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="stockLevel">Quantity in Stock</label>
            <input
              type="number"
              id="stockLevel"
              name="stockLevel"
              min="0"
              value={formData.stockLevel}
              onChange={handleChange}
              className={classNames(styles.input, { [styles.inputError]: formErrors.stockLevel })}
            />
            {formErrors.stockLevel && <span className={styles.errorText}>{formErrors.stockLevel}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="reorderLevel">Reorder Level</label>
            <input
              type="number"
              id="reorderLevel"
              name="reorderLevel"
              min="0"
              value={formData.reorderLevel}
              onChange={handleChange}
              className={classNames(styles.input, { [styles.inputError]: formErrors.reorderLevel })}
            />
            {formErrors.reorderLevel && <span className={styles.errorText}>{formErrors.reorderLevel}</span>}
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="location">Location</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={classNames(styles.input, { [styles.inputError]: formErrors.location })}
            />
            {formErrors.location && <span className={styles.errorText}>{formErrors.location}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="supplierId">Supplier ID</label>
            <input
              type="text"
              id="supplierId"
              name="supplierId"
              value={formData.supplierId}
              onChange={handleChange}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.formActions}>
          <button 
            type="button" 
            onClick={handleCancel} 
            className={styles.cancelButton}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className={styles.submitButton}
            disabled={isSubmitting || updateLoading}
          >
            {isSubmitting ? 'Updating...' : 'Update Inventory Item'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditInventoryItem;