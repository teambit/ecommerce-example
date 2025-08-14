import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { CartIcon } from './cart-icon.js';

export const BasicCartIcon = () => {
  return (
    <MockProvider>
      <CartIcon />
    </MockProvider>
  );
};

export const CartIconWithItems = () => {
  return (
    <MockProvider>
      <CartIcon itemCount={3} />
    </MockProvider>
  );
};

export const CartIconWithManyItems = () => {
  return (
    <MockProvider>
      <CartIcon itemCount={125} />
    </MockProvider>
  );
};

export const CartIconDifferentSizes = () => {
  return (
    <MockProvider>
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <CartIcon size={16} itemCount={2} />
        <CartIcon size={24} itemCount={5} />
        <CartIcon size={32} itemCount={10} />
        <CartIcon size={48} itemCount={99} />
      </div>
    </MockProvider>
  );
};

export const CartIconWithCustomColor = () => {
  return (
    <MockProvider>
      <div style={{ display: 'flex', gap: '24px' }}>
        <CartIcon color="var(--colors-primary-default)" itemCount={4} />
        <CartIcon color="var(--colors-accent-default)" itemCount={8} />
        <CartIcon color="var(--colors-secondary-default)" itemCount={12} />
      </div>
    </MockProvider>
  );
};

export const CartIconWithoutBadge = () => {
  return (
    <MockProvider>
      <CartIcon itemCount={5} showBadge={false} />
    </MockProvider>
  );
};