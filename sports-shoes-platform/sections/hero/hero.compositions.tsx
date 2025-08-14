import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Hero } from './hero.js';

export const BasicHero = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <Hero />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const CustomHero = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <Hero 
          title="Run Further, Faster, Stronger" 
          subtitle="Experience ultimate comfort and performance with our latest collection of running shoes designed for every terrain and distance."
          imageUrl="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1950&q=80"
          imageAlt="Red running shoes on a vibrant background"
          ctaText="Shop Running Shoes"
          secondaryCtaText="View All Categories"
        />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const BasketballHero = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <Hero 
          title="Dominate The Court" 
          subtitle="Engineered for explosive power, stability and agility. Our basketball shoes give you the edge when it matters most."
          imageUrl="https://images.unsplash.com/photo-1579338559194-a162d19bf842?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1950&q=80"
          imageAlt="Basketball shoes on court"
          ctaText="Explore Basketball Collection"
          secondaryCtaText="View Size Guide"
          ctaUrl="/categories/basketball"
          secondaryCtaUrl="/size-guide"
        />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};