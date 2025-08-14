import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { Button } from '@shop-online/design.actions.button';
import { useCart } from '@shop-online/shopping-cart.hooks.use-cart';
import { Order, AddressType, OrderStatus } from '@shop-online/orders.entities.order';
import styles from './order-summary.module.scss';
import { AddressFormData } from './address-form-data-type.js';

export type OrderSummaryProps = {
  /**
   * Initial shipping address data
   */
  shippingAddress?: AddressType;
  /**
   * Initial billing address data
   */
  billingAddress?: AddressType;
  /**
   * Function to handle form submission
   */
  onSubmit?: (order: Order) => void;
  /**
   * Additional CSS class name
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function OrderSummary({
  shippingAddress = {
    street: '123 Sports Ave',
    city: 'Athletic City',
    state: 'AC',
    zip: '12345',
    country: 'United States'
  },
  billingAddress = {
    street: '123 Sports Ave',
    city: 'Athletic City',
    state: 'AC',
    zip: '12345',
    country: 'United States'
  },
  onSubmit,
  className,
  style
}: OrderSummaryProps) {
  const navigate = useNavigate();
  const { cart, loading, error, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [addressForm, setAddressForm] = useState<AddressFormData>({
    shippingAddress: { ...shippingAddress },
    billingAddress: { ...billingAddress },
    useSameForBilling: true
  });

  const handleAddressChange = (type: 'shipping' | 'billing', field: keyof AddressType, value: string) => {
    setAddressForm(prev => ({
      ...prev,
      [type === 'shipping' ? 'shippingAddress' : 'billingAddress']: {
        ...prev[type === 'shipping' ? 'shippingAddress' : 'billingAddress'],
        [field]: value
      }
    }));
  };

  const handleSameAddressToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const useSame = e.target.checked;
    setAddressForm(prev => ({
      ...prev,
      useSameForBilling: useSame,
      billingAddress: useSame ? { ...prev.shippingAddress } : { ...prev.billingAddress }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cart || cart.items.length === 0) return;
    
    setIsProcessing(true);
    
    try {
      // Here you would typically call an API to create an order
      // For now, we'll simulate this with a timeout
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create order object (in a real app, this would come from the API)
      const newOrder = Order.from({
        id: `order-${Date.now()}`,
        userId: 'current-user-id',
        orderDate: new Date().toISOString(),
        shippingAddress: addressForm.shippingAddress,
        billingAddress: addressForm.useSameForBilling 
          ? addressForm.shippingAddress 
          : addressForm.billingAddress,
        total: cart.total,
        status: 'PENDING' as OrderStatus,
        items: cart.items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price
        })),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      
      // Call the onSubmit handler if provided
      if (onSubmit) {
        onSubmit(newOrder);
      }
      
      // Clear the cart
      await clearCart();
      
      // Redirect to the order confirmation page
      navigate(`/orders?orderId=${newOrder.id}`);
    } catch (err) {
      console.error('Error creating order:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) {
    return <div className={styles.loading}>Loading cart...</div>;
  }

  if (error) {
    return <div className={styles.error}>Error loading cart: {error.message}</div>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className={classNames(styles.emptyCart, className)} style={style}>
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart to place an order.</p>
        <Button appearance="primary" onClick={() => navigate('/products')}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className={classNames(styles.orderSummary, className)} style={style}>
      <h2 className={styles.title}>Order Summary</h2>
      
      <div className={styles.cartSummary}>
        <h3>Cart Items ({cart.items.length})</h3>
        <ul className={styles.itemsList}>
          {cart.items.map((item) => (
            <li key={item.id} className={styles.cartItem}>
              <div className={styles.itemInfo}>
                <span className={styles.itemName}>{item.product.name}</span>
                <span className={styles.itemQuantity}>Qty: {item.quantity}</span>
              </div>
              <span className={styles.itemPrice}>${(item.product.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        
        <div className={styles.cartTotal}>
          <span>Total:</span>
          <span className={styles.totalAmount}>${cart.total.toFixed(2)}</span>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className={styles.addressForm}>
        <div className={styles.addressSection}>
          <h3>Shipping Address</h3>
          <div className={styles.formGroup}>
            <label htmlFor="shipping-street">Street</label>
            <input
              id="shipping-street"
              type="text"
              value={addressForm.shippingAddress.street}
              onChange={(e) => handleAddressChange('shipping', 'street', e.target.value)}
              required
            />
          </div>
          
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="shipping-city">City</label>
              <input
                id="shipping-city"
                type="text"
                value={addressForm.shippingAddress.city}
                onChange={(e) => handleAddressChange('shipping', 'city', e.target.value)}
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="shipping-state">State</label>
              <input
                id="shipping-state"
                type="text"
                value={addressForm.shippingAddress.state}
                onChange={(e) => handleAddressChange('shipping', 'state', e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="shipping-zip">ZIP Code</label>
              <input
                id="shipping-zip"
                type="text"
                value={addressForm.shippingAddress.zip}
                onChange={(e) => handleAddressChange('shipping', 'zip', e.target.value)}
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="shipping-country">Country</label>
              <input
                id="shipping-country"
                type="text"
                value={addressForm.shippingAddress.country}
                onChange={(e) => handleAddressChange('shipping', 'country', e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className={styles.sameAddressToggle}>
            <input
              id="same-address"
              type="checkbox"
              checked={addressForm.useSameForBilling}
              onChange={handleSameAddressToggle}
            />
            <label htmlFor="same-address">Use same address for billing</label>
          </div>
        </div>
        
        {!addressForm.useSameForBilling && (
          <div className={styles.addressSection}>
            <h3>Billing Address</h3>
            <div className={styles.formGroup}>
              <label htmlFor="billing-street">Street</label>
              <input
                id="billing-street"
                type="text"
                value={addressForm.billingAddress.street}
                onChange={(e) => handleAddressChange('billing', 'street', e.target.value)}
                required
              />
            </div>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="billing-city">City</label>
                <input
                  id="billing-city"
                  type="text"
                  value={addressForm.billingAddress.city}
                  onChange={(e) => handleAddressChange('billing', 'city', e.target.value)}
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="billing-state">State</label>
                <input
                  id="billing-state"
                  type="text"
                  value={addressForm.billingAddress.state}
                  onChange={(e) => handleAddressChange('billing', 'state', e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="billing-zip">ZIP Code</label>
                <input
                  id="billing-zip"
                  type="text"
                  value={addressForm.billingAddress.zip}
                  onChange={(e) => handleAddressChange('billing', 'zip', e.target.value)}
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="billing-country">Country</label>
                <input
                  id="billing-country"
                  type="text"
                  value={addressForm.billingAddress.country}
                  onChange={(e) => handleAddressChange('billing', 'country', e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
        )}
        
        <div className={styles.submitSection}>
          <Button
            appearance="primary"
            type="submit"
            disabled={isProcessing || cart.items.length === 0}
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
          </Button>
        </div>
      </form>
    </div>
  );
}