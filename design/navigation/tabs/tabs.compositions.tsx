/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Tabs } from './tabs.js';

// Icons for tabs
const ShoeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 14L22 14L22 16C22 17.1046 21.1046 18 20 18L4 18C2.89543 18 2 17.1046 2 16L2 14Z" stroke="currentColor" strokeWidth="2" />
    <path d="M5 14L8 6C8.6 4.8 9.6 4 11 4L13 4C15.5 4 16.5 7 17 10C17.5 13 20 14 22 14" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 4H5L5.5 6M5.5 6L7 14H17L19 6H5.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8" cy="19" r="2" stroke="currentColor" strokeWidth="2" />
    <circle cx="16" cy="19" r="2" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const TagIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 7C4 5.34315 5.34315 4 7 4H11.9172C12.7135 4 13.4886 4.29639 14.0815 4.83709L19.6247 9.90429C20.7753 10.9765 20.7753 12.7194 19.6247 13.7916L13.494 19.4246C12.3433 20.4968 10.4695 20.4968 9.31884 19.4246L4.80105 15.2587C4.29332 14.7889 4 14.1337 4 13.4503V7Z" stroke="currentColor" strokeWidth="2" />
    <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="2" />
  </svg>
);

// Basic Tabs
export const BasicTabs = () => {
  return (
    <ShopOnlineTheme>
      <Tabs
        items={[
          {
            id: 'trending',
            label: 'Trending',
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Trending Shoes</h3>
                <p>Discover the hottest styles that everyone is wearing right now.</p>
                <p>Our trending shoes section features the most popular shoes of the season.</p>
              </div>
            )
          },
          {
            id: 'new-arrivals',
            label: 'New Arrivals',
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Just Arrived</h3>
                <p>Browse our latest shoe collections that just hit the shelves.</p>
                <p>Updated weekly with the freshest designs from top brands.</p>
              </div>
            )
          },
          {
            id: 'best-sellers',
            label: 'Best Sellers',
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Customer Favorites</h3>
                <p>These are the shoes our customers love most.</p>
                <p>Tried, tested, and highly rated by shoppers like you.</p>
              </div>
            )
          }
        ]}
      />
    </ShopOnlineTheme>
  );
};

// Tabs with Icons
export const TabsWithIcons = () => {
  return (
    <ShopOnlineTheme>
      <Tabs
        items={[
          {
            id: 'products',
            label: 'Products',
            icon: ShoeIcon,
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Our Products</h3>
                <p>Browse our extensive collection of athletic and casual footwear.</p>
                <p>With options for every activity and style preference.</p>
              </div>
            )
          },
          {
            id: 'cart',
            label: 'Shopping Cart',
            icon: CartIcon,
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Your Shopping Cart</h3>
                <p>Review the items you've selected before checkout.</p>
                <p>Adjust quantities or remove items as needed.</p>
              </div>
            )
          },
          {
            id: 'offers',
            label: 'Special Offers',
            icon: TagIcon,
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Current Promotions</h3>
                <p>Don't miss out on our limited-time deals and discounts!</p>
                <p>Save big on select styles and collections.</p>
              </div>
            )
          }
        ]}
      />
    </ShopOnlineTheme>
  );
};

// Tabs with Disabled Tab
export const TabsWithDisabledOption = () => {
  return (
    <ShopOnlineTheme>
      <Tabs
        items={[
          {
            id: 'men',
            label: 'Men\'s Shoes',
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Men's Collection</h3>
                <p>Explore our men's footwear, from running shoes to casual classics.</p>
                <p>Available in a wide range of sizes and styles.</p>
              </div>
            )
          },
          {
            id: 'women',
            label: 'Women\'s Shoes',
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Women's Collection</h3>
                <p>Discover our women's shoes, combining style and comfort.</p>
                <p>Perfect for everything from athletic performance to everyday wear.</p>
              </div>
            )
          },
          {
            id: 'kids',
            label: 'Kids\' Shoes',
            disabled: true,
            content: (
              <div>
                <h3 style={{ margin: '0 0 16px 0' }}>Kids' Collection</h3>
                <p>This collection is currently unavailable.</p>
                <p>Please check back soon for our new kids' range.</p>
              </div>
            )
          }
        ]}
      />
    </ShopOnlineTheme>
  );
};