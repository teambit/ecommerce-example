import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { FeaturesSection } from './features-section.js';
import { FeatureType } from './feature-type.js';

// Sample feature data
const runningFeatures: FeatureType[] = [
  {
    title: 'Shock Absorption',
    description: 'Advanced cushioning system that absorbs impact for a smooth and comfortable run.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Running shoe with shock absorption technology'
  },
  {
    title: 'Lightweight Design',
    description: 'Ultra-light construction to reduce fatigue during long runs.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Lightweight running shoes'
  },
  {
    title: 'Enhanced Grip',
    description: 'Superior traction pattern designed for various terrains and weather conditions.',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Running shoe sole with enhanced grip'
  },
  {
    title: 'Temperature Control',
    description: 'Ventilation system that keeps your feet cool and dry during intense workouts.',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Breathable running shoes'
  }
];

const basketballFeatures: FeatureType[] = [
  {
    title: 'Ankle Support',
    description: 'Reinforced ankle collar for maximum stability during quick directional changes.',
    image: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Basketball shoe with ankle support'
  },
  {
    title: 'Court Traction',
    description: 'Specialized rubber outsole designed for optimal grip on indoor courts.',
    image: 'https://images.unsplash.com/photo-1605034313761-73ea4a0cfbf3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Basketball shoe sole with court traction'
  },
  {
    title: 'Impact Protection',
    description: 'Advanced cushioning technology that absorbs landing impact after jumps.',
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Basketball shoes with impact protection'
  },
  {
    title: 'Responsive Feel',
    description: 'Energy-returning materials that enhance your explosive movements on the court.',
    image: 'https://images.unsplash.com/photo-1607432750772-48f115577492?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Responsive basketball shoes'
  }
];

export const DefaultFeaturesSection = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <FeaturesSection />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const RunningFeaturesSection = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <FeaturesSection 
          title="Premium Running Technology"
          subtitle="Explore the cutting-edge features that make our running shoes stand out from the competition."
          caption="RUNNING EXCELLENCE"
          features={runningFeatures}
          ctaText="Shop Running Collection"
          ctaUrl="/category/running"
        />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const BasketballFeaturesWithDarkBackground = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <FeaturesSection 
          title="Dominate The Court"
          subtitle="Professional-grade basketball shoes with features designed for elite performance."
          caption="BASKETBALL INNOVATION"
          features={basketballFeatures}
          ctaText="View Basketball Shoes"
          ctaUrl="/category/basketball"
          background="secondary"
          align="left"
        />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};