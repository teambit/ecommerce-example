import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { OrderIcon, orderIcon as OrderIconCreated } from './order-icon.js';

export const BasicOrderIcon = () => {
  return (
    <MockProvider>
      <OrderIcon />
    </MockProvider>
  );
};

export const CustomSizeAndColor = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: 'var(--spacing-medium)', alignItems: 'center' }}>
        <OrderIcon size={16} color="var(--colors-primary-default)" />
        <OrderIcon size={24} color="var(--colors-secondary-default)" />
        <OrderIcon size={32} color="var(--colors-accent-default)" />
        <OrderIcon size={48} color="var(--colors-status-positive-default)" />
      </div>
    </ShopOnlineTheme>
  );
};

export const OrderIconWithEffects = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: 'var(--spacing-large)', alignItems: 'center' }}>
        <OrderIcon size={32} color="var(--colors-primary-default)" spin />
        <OrderIcon size={32} color="var(--colors-secondary-default)" pulse />
        <OrderIcon size={32} color="var(--colors-accent-default)" flip />
      </div>
    </ShopOnlineTheme>
  );
};

export const CreatedOrderIcon = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ 
        display: 'flex', 
        padding: 'var(--spacing-medium)',
        background: 'var(--colors-surface-secondary)',
        borderRadius: 'var(--borders-radius-medium)',
        gap: 'var(--spacing-medium)',
        boxShadow: 'var(--effects-shadows-small)'
      }}>
        <OrderIconCreated size={36} color="var(--colors-primary-default)" />
        <div>
          <h3 style={{ margin: 0, color: 'var(--colors-text-primary)' }}>Order Created</h3>
          <p style={{ margin: 0, color: 'var(--colors-text-secondary)' }}>Your order has been successfully placed</p>
        </div>
      </div>
    </ShopOnlineTheme>
  );
};