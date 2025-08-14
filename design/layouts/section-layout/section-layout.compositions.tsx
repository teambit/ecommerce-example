import React from 'react';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Paragraph } from '@shop-online/design.typography.paragraph';
import { SectionLayout } from './section-layout.js';

export const BasicSection = () => {
  return (
    <ShopOnlineTheme>
      <SectionLayout 
        title="Featured Products"
        subtitle="Discover our selection of premium sports shoes designed for performance and style"
      >
        <div style={{ padding: '20px', backgroundColor: 'var(--colors-surface-primary)', borderRadius: 'var(--borders-radius-medium)' }}>
          <Paragraph>This is the main content area of the section where products would be displayed.</Paragraph>
        </div>
      </SectionLayout>
    </ShopOnlineTheme>
  );
};

export const CenteredWithCaption = () => {
  return (
    <ShopOnlineTheme>
      <SectionLayout 
        title="Summer Collection"
        subtitle="Beat the heat with our breathable and lightweight running shoes perfect for summer training"
        caption="New Arrivals"
        align="center"
      >
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '20px',
          padding: '10px'
        }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} style={{ 
              padding: '20px', 
              backgroundColor: 'var(--colors-surface-primary)', 
              borderRadius: 'var(--borders-radius-medium)',
              boxShadow: 'var(--effects-shadows-small)'
            }}>
              <Paragraph align="center">Product Card {i + 1}</Paragraph>
            </div>
          ))}
        </div>
      </SectionLayout>
    </ShopOnlineTheme>
  );
};

export const PrimarySectionWithBackground = () => {
  return (
    <ShopOnlineTheme>
      <SectionLayout 
        title="Join Our Exclusive Club"
        subtitle="Get early access to limited editions and special discounts on premium sports footwear"
        background="primary"
        align="center"
      >
        <div style={{ 
          maxWidth: '600px',
          margin: '0 auto',
          padding: '30px', 
          backgroundColor: 'rgba(255, 255, 255, 0.1)', 
          borderRadius: 'var(--borders-radius-large)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <Paragraph color="accent" align="center" weight="bold">
            Sign up now and receive 15% off your first purchase
          </Paragraph>
        </div>
      </SectionLayout>
    </ShopOnlineTheme>
  );
};