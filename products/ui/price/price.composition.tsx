import React from 'react';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Price } from './price.js';

export const BasicPrice = () => {
  return (
    <ShopOnlineTheme>
      <Price price={99.99} currency="USD" />
    </ShopOnlineTheme>
  );
};

export const EuroPrice = () => {
  return (
    <ShopOnlineTheme>
      <Price price={89.99} currency="EUR" />
    </ShopOnlineTheme>
  );
};

export const DiscountedPrice = () => {
  return (
    <ShopOnlineTheme>
      <Price 
        price={79.99} 
        originalPrice={129.99} 
        isDiscounted={true} 
        currency="USD" 
      />
    </ShopOnlineTheme>
  );
};

export const DifferentCurrencies = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Price price={99.99} currency="USD" />
        <Price price={89.99} currency="EUR" />
        <Price price={74.99} currency="GBP" />
        <Price price={12999} currency="JPY" />
      </div>
    </ShopOnlineTheme>
  );
};