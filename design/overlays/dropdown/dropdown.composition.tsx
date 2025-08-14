/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/label-has-associated-control */
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Dropdown } from './dropdown.js';

export const BasicDropdown = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '50px', display: 'flex', justifyContent: 'center' }}>
          <Dropdown 
            trigger={<button style={{ 
              padding: '8px 16px', 
              backgroundColor: 'var(--colors-primary-default)', 
              color: 'var(--colors-text-inverse)', 
              border: 'none', 
              borderRadius: 'var(--borders-radius-medium)',
              cursor: 'pointer'
            }}>
              Categories
            </button>}
          >
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ padding: '8px 0' }}>Running Shoes</li>
              <li style={{ padding: '8px 0' }}>Basketball Shoes</li>
              <li style={{ padding: '8px 0' }}>Training Shoes</li>
              <li style={{ padding: '8px 0' }}>Lifestyle Shoes</li>
            </ul>
          </Dropdown>
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const FilterDropdown = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '50px', display: 'flex', justifyContent: 'center' }}>
          <Dropdown 
            trigger={<div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '5px',
              fontWeight: 'var(--typography-font-weight-medium)'
            }}>
              Filter by
              <span style={{ fontSize: '10px', marginTop: '2px' }}>▼</span>
            </div>}
            openPosition="bottom-right"
          >
            <div>
              <h4 style={{ margin: '0 0 10px' }}>Price Range</h4>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <input 
                  type="range" 
                  min="0" 
                  max="300" 
                  defaultValue="150"
                  style={{ width: '100%' }}
                />
              </div>
              <h4 style={{ margin: '10px 0' }}>Brand</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" /> Nike
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" /> Adidas
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" /> Puma
                </label>
              </div>
            </div>
          </Dropdown>
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const UserDropdown = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '50px', display: 'flex', justifyContent: 'center' }}>
          <Dropdown 
            trigger={
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: 'var(--borders-radius-circle)', 
                backgroundColor: 'var(--colors-accent-default)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--colors-text-inverse)',
                fontWeight: 'var(--typography-font-weight-bold)'
              }}>
                JD
              </div>
            }
            contentClassName="user-dropdown"
          >
            <div style={{ minWidth: '200px' }}>
              <div style={{ 
                padding: '0 0 12px', 
                borderBottom: 'var(--borders-default-width) var(--borders-default-style) var(--borders-default-color)',
                marginBottom: '12px'
              }}>
                <div style={{ fontWeight: 'var(--typography-font-weight-bold)' }}>John Doe</div>
                <div style={{ fontSize: 'var(--typography-sizes-body-small)', color: 'var(--colors-text-secondary)' }}>john.doe@example.com</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="#" style={{ textDecoration: 'none', color: 'var(--colors-text-primary)' }}>My Account</a>
                <a href="#" style={{ textDecoration: 'none', color: 'var(--colors-text-primary)' }}>Order History</a>
                <a href="#" style={{ textDecoration: 'none', color: 'var(--colors-text-primary)' }}>Favorites</a>
                <a href="#" style={{ textDecoration: 'none', color: 'var(--colors-status-negative-default)', marginTop: '8px' }}>Sign Out</a>
              </div>
            </div>
          </Dropdown>
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};