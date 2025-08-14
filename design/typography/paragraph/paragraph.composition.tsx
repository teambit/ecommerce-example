/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Paragraph } from './paragraph.js';

export const BasicParagraph = () => {
  return (
    <ShopOnlineTheme>
      <Paragraph>
        Experience ultimate comfort with our new Air Cloud running shoes. 
        Designed with responsive cushioning and breathable mesh, they're perfect for 
        your daily runs or training sessions.
      </Paragraph>
    </ShopOnlineTheme>
  );
};

export const ParagraphSizes = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-medium)' }}>
        <Paragraph size="small">
          Small: Lightweight construction with no-sew overlays for durability and support.
        </Paragraph>
        <Paragraph size="default">
          Default: Featuring our patented React foam technology for a responsive feel with every step.
        </Paragraph>
        <Paragraph size="large">
          Large: The specially designed traction pattern provides stability on various surfaces.
        </Paragraph>
      </div>
    </ShopOnlineTheme>
  );
};

export const ParagraphWeightsAndColors = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-medium)' }}>
        <Paragraph weight="regular" color="primary">
          Primary text with regular weight. Perfect for general product descriptions.
        </Paragraph>
        <Paragraph weight="medium" color="secondary">
          Secondary text with medium weight. Ideal for specifications and features.
        </Paragraph>
        <Paragraph weight="bold" color="accent">
          Accent text with bold weight. Great for highlighting special offers.
        </Paragraph>
      </div>
    </ShopOnlineTheme>
  );
};

export const ParagraphAlignments = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 'var(--spacing-medium)',
        backgroundColor: 'var(--colors-surface-primary)',
        padding: 'var(--spacing-medium)',
        borderRadius: 'var(--borders-radius-medium)'
      }}>
        <Paragraph align="left">
          Left aligned: Our new collection features the latest innovations in sports footwear technology.
        </Paragraph>
        <Paragraph align="center">
          Center aligned: Limited edition designs available exclusively online.
        </Paragraph>
        <Paragraph align="right">
          Right aligned: Free shipping on orders over $100.
        </Paragraph>
        <Paragraph align="justify">
          Justify aligned: Our commitment to sustainability means we use recycled materials in all our premium sports shoes. From the outer sole to the laces, we've reimagined athletic footwear with the environment in mind, without compromising on performance or style.
        </Paragraph>
      </div>
    </ShopOnlineTheme>
  );
};