import React from 'react';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Heading } from './heading.js';

export const PrimaryHeadings = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px' }}>
        <Heading level={1}>The Ultimate Running Experience</Heading>
        <Heading level={2}>New Collection Available Now</Heading>
        <Heading level={3}>Featured Basketball Shoes</Heading>
      </div>
    </ShopOnlineTheme>
  );
};

export const VisualVsSemanticHeadings = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px' }}>
        <Heading level={2} visualLevel={1}>
          Semantic H2 with H1 Visual Style
        </Heading>
        <Heading level={3} visualLevel={2}>
          Semantic H3 with H2 Visual Style
        </Heading>
        <Heading level={1} visualLevel={4}>
          Semantic H1 with H4 Visual Style
        </Heading>
      </div>
    </ShopOnlineTheme>
  );
};

export const ProductCategoryHeadings = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px', maxWidth: '700px' }}>
        <div style={{ marginBottom: '30px' }}>
          <Heading level={2}>Running Shoes</Heading>
          <p style={{ color: 'var(--colors-text-secondary)' }}>
            Engineered for maximum comfort and performance on any terrain.
          </p>
        </div>
        
        <div style={{ marginBottom: '30px' }}>
          <Heading level={2}>Basketball Shoes</Heading>
          <p style={{ color: 'var(--colors-text-secondary)' }}>
            Superior grip and ankle support for your best game yet.
          </p>
        </div>
        
        <div>
          <Heading level={2}>Training Shoes</Heading>
          <p style={{ color: 'var(--colors-text-secondary)' }}>
            Versatile performance for any workout routine.
          </p>
        </div>
      </div>
    </ShopOnlineTheme>
  );
};

export const CustomStyledHeadings = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>
        <Heading 
          level={1} 
          className="sale-heading"
          style={{ 
            color: 'var(--colors-primary-default)',
            textTransform: 'uppercase',
            borderBottom: '3px solid var(--colors-primary-default)',
            paddingBottom: '10px'
          }}
        >
          Flash Sale - 48 Hours Only!
        </Heading>
        
        <Heading 
          level={3}
          style={{ 
            color: 'var(--colors-status-negative-default)',
            fontWeight: 'var(--typography-font-weight-semi-bold)'
          }}
        >
          Up to 50% off selected items
        </Heading>
      </div>
    </ShopOnlineTheme>
  );
};