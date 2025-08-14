import React from 'react';
import { Card } from './card.js';

export const BasicCard = () => {
  return (
    <Card title="Basic Card">
      <p>This is a simple card with just a title and some content.</p>
    </Card>
  );
};

export const SportsShoeCard = () => {
  return (
    <Card
      variant="elevated"
      image="https://images.unsplash.com/photo-1590822185813-9f18a6910a42?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxzcG9ydCUyMHNob2VzfGVufDF8MHx8b3JhbmdlfDE3NDQxNTgxMDB8MA&ixlib=rb-4.0.3"
      imageAlt="Orange Sport Running Shoes"
      category="running"
      discountPercentage={20}
      title="Ultra Boost 5.0"
      interactive
    >
      <div style={{ marginBottom: '12px' }}>
        <p style={{ fontWeight: 'bold', fontSize: '18px', margin: '0 0 8px 0' }}>$129.99</p>
        <p style={{ textDecoration: 'line-through', color: '#666', margin: 0 }}>$159.99</p>
      </div>
      <p>Premium running shoes with responsive cushioning for maximum comfort on any terrain.</p>
    </Card>
  );
};

export const CardWithHeaderAndFooter = () => {
  return (
    <Card
      header={{
        title: "Basketball Pro Elite",
        content: <div style={{ color: '#666' }}>Limited Edition</div>
      }}
      footer={{
        content: (
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <button style={{ 
              padding: '8px 16px', 
              backgroundColor: 'var(--colors-primary-default)', 
              color: 'var(--colors-text-inverse)', 
              border: 'none', 
              borderRadius: 'var(--borders-radius-small)',
              cursor: 'pointer'
            }}>
              Add to Cart
            </button>
            <span style={{ alignSelf: 'center' }}>$189.99</span>
          </div>
        )
      }}
      image="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwzfHxzcG9ydCUyMHNob2VzfGVufDF8MHx8b3JhbmdlfDE3NDQxNTgxMDB8MA&ixlib=rb-4.0.3"
      imageAlt="Basketball shoes on court"
      category="basketball"
      variant="featured"
    >
      <p>Professional-grade basketball shoes with enhanced ankle support and superior grip for the court.</p>
    </Card>
  );
};

export const OutlinedProductComparisonCards = () => {
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Card
        variant="outlined"
        title="TrailRunner X1"
        image="https://images.unsplash.com/photo-1591453512076-8d4ebecd58e7?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxMHx8c3BvcnQlMjBzaG9lc3xlbnwxfDB8fG9yYW5nZXwxNzQ0MTU4MTAwfDA&ixlib=rb-4.0.3"
        imageAlt="Trail running shoes"
        category="running"
        style={{ width: '300px' }}
      >
        <ul style={{ paddingLeft: '20px' }}>
          <li>All-terrain traction</li>
          <li>Waterproof design</li>
          <li>Lightweight (280g)</li>
          <li>$139.99</li>
        </ul>
      </Card>
      
      <Card
        variant="outlined"
        title="UrbanTrail Pro"
        image="https://images.unsplash.com/photo-1619343573344-ac17fce91257?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxzcG9ydCUyMHNob2VzfGVufDF8MHx8b3JhbmdlfDE3NDQxNTgxMDB8MA&ixlib=rb-4.0.3"
        imageAlt="Urban trail shoes"
        category="lifestyle"
        style={{ width: '300px' }}
      >
        <ul style={{ paddingLeft: '20px' }}>
          <li>City-to-trail versatility</li>
          <li>Water-resistant</li>
          <li>Medium weight (310g)</li>
          <li>$149.99</li>
        </ul>
      </Card>
    </div>
  );
};