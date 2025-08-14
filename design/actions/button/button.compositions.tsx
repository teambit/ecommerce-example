import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Button } from './button.js';

// Basic button examples with different appearances
export const PrimaryButton = () => (
  <MemoryRouter>
    <ShopOnlineTheme>
      <Button appearance="primary">SHOP NOW</Button>
    </ShopOnlineTheme>
  </MemoryRouter>
);

export const SecondaryButton = () => (
  <MemoryRouter>
    <ShopOnlineTheme>
      <Button appearance="secondary">ADD TO CART</Button>
    </ShopOnlineTheme>
  </MemoryRouter>
);

export const TertiaryButton = () => (
  <MemoryRouter>
    <ShopOnlineTheme>
      <Button appearance="tertiary">VIEW DETAILS</Button>
    </ShopOnlineTheme>
  </MemoryRouter>
);

// Button with link functionality
export const ButtonAsLink = () => (
  <MemoryRouter>
    <ShopOnlineTheme>
      <Button appearance="primary" href="/products/running-shoes">EXPLORE RUNNING</Button>
    </ShopOnlineTheme>
  </MemoryRouter>
);

// Disabled button
export const DisabledButton = () => (
  <MemoryRouter>
    <ShopOnlineTheme>
      <Button appearance="primary" disabled>OUT OF STOCK</Button>
    </ShopOnlineTheme>
  </MemoryRouter>
);

// Button varieties on a sports-themed background
export const ButtonsInContext = () => (
  <MemoryRouter>
    <ShopOnlineTheme>
      <div style={{ 
        padding: '30px', 
        borderRadius: 'var(--borders-radius-medium)', 
        backgroundColor: 'var(--colors-surface-secondary)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        maxWidth: '400px'
      }}>
        <h3 style={{ 
          margin: '0 0 10px',
          color: 'var(--colors-text-primary)',
          fontFamily: 'var(--typography-font-family)',
          fontSize: 'var(--typography-sizes-heading-h4)'
        }}>
          NIKE AIR ZOOM PEGASUS 38
        </h3>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Button appearance="primary">BUY NOW</Button>
          <Button appearance="tertiary">ADD TO WISHLIST</Button>
        </div>
        <div>
          <Button 
            appearance="secondary" 
            href="/products/categories/running"
            external={true}
          >
            EXPLORE RUNNING COLLECTION
          </Button>
        </div>
      </div>
    </ShopOnlineTheme>
  </MemoryRouter>
);