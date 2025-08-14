/* eslint-disable no-nested-ternary */
/* eslint-disable no-console */
import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { CartItem as CartItemEntity, mockCartItem } from '@shop-online/shopping-cart.entities.cart-item';
import { CartItem } from './cart-item.js';

// Sample product data
const sampleProduct = {
  id: '1',
  name: 'Yellow BIG Lighter',
  thumbnail: 'https://images.unsplash.com/flagged/photo-1595580081234-5c6519ef4f52?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXwxfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
  price: 5.99
};

const whiteSneakers = {
  id: '2',
  name: 'Doc Sneakers - White',
  thumbnail: 'https://images.unsplash.com/photo-1650776943645-827406367549?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw1fHxwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXwxfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
  price: 89.99
};

const charcoalMask = {
  id: '3',
  name: 'Charcoal Skin Mask',
  thumbnail: 'https://images.unsplash.com/photo-1619153709656-b2cf605b819b?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXwxfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
  price: 24.50
};

// Basic Cart Item
export const BasicCartItem = () => {
  const cartItem = mockCartItem({
    id: '1',
    productId: '1',
    quantity: 1,
    price: 5.99
  });
  
  return (
    <MockProvider>
      <CartItem 
        item={cartItem} 
        product={sampleProduct}
        onChange={(quantity) => console.log('Quantity changed to:', quantity)}
        onDelete={() => console.log('Item deleted')}
      />
    </MockProvider>
  );
};

// Cart Item with Higher Quantity
export const CartItemWithQuantity = () => {
  const cartItem = mockCartItem({
    id: '2',
    productId: '2',
    quantity: 3,
    price: 89.99
  });
  
  return (
    <MockProvider>
      <CartItem 
        item={cartItem} 
        product={whiteSneakers}
        onChange={(quantity) => console.log('Quantity changed to:', quantity)}
        onDelete={() => console.log('Item deleted')}
      />
    </MockProvider>
  );
};

// Multiple Cart Items
export const MultipleCartItems = () => {
  const cartItems = [
    mockCartItem({
      id: '1',
      productId: '1',
      quantity: 1,
      price: 5.99
    }),
    mockCartItem({
      id: '2',
      productId: '2',
      quantity: 2,
      price: 89.99
    }),
    mockCartItem({
      id: '3',
      productId: '3',
      quantity: 1,
      price: 24.50
    })
  ];
  
  return (
    <MockProvider>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {cartItems.map((item, index) => {
          const product = index === 0 ? sampleProduct : 
                          index === 1 ? whiteSneakers : charcoalMask;
          
          return (
            <CartItem 
              key={item.id}
              item={item} 
              product={product}
              onChange={(quantity) => console.log(`Item ${item.id} quantity changed to:`, quantity)}
              onDelete={() => console.log(`Item ${item.id} deleted`)}
            />
          );
        })}
      </div>
    </MockProvider>
  );
};