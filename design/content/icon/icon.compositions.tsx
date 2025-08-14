import React from 'react';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Icon, createIcon } from './icon.js';

// Sample icon paths
const HomeIconPath = <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />;
const CartIconPath = <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />;
const HeartIconPath = <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />;

// Create reusable icons
const HomeIcon = createIcon(HomeIconPath);
const CartIcon = createIcon(CartIconPath);
const HeartIcon = createIcon(HeartIconPath);

export const BasicIcon = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: 'var(--spacing-medium)' }}>
        <Icon>
          {HomeIconPath}
        </Icon>
      </div>
    </ShopOnlineTheme>
  );
};

export const IconsWithDifferentSizes = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-medium)' }}>
        <HomeIcon size={16} />
        <HomeIcon size={24} />
        <HomeIcon size={32} />
        <HomeIcon size={48} />
      </div>
    </ShopOnlineTheme>
  );
};

export const IconsWithDifferentColors = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: 'var(--spacing-medium)' }}>
        <CartIcon color="var(--colors-primary-default)" />
        <CartIcon color="var(--colors-secondary-default)" />
        <CartIcon color="var(--colors-accent-default)" />
        <CartIcon color="var(--colors-status-positive-default)" />
        <CartIcon color="var(--colors-status-negative-default)" />
      </div>
    </ShopOnlineTheme>
  );
};

export const IconsWithEffects = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: 'var(--spacing-medium)' }}>
        <HeartIcon flip />
        <HeartIcon spin />
        <HeartIcon pulse />
        <HeartIcon color="var(--colors-status-negative-default)" size={32} title="Favorite" onClick={() => alert('Icon clicked!')} />
      </div>
    </ShopOnlineTheme>
  );
};