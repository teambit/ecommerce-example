import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme, ThemeMode } from '@shop-online/design.shop-online-theme';
import { ThemeToggler } from './theme-toggler.js';

export const BasicThemeToggler = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
          <ThemeToggler />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const ThemeTogglerWithLabel = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
          <ThemeToggler showLabel />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const CustomSizedThemeToggler = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <ThemeToggler size={20} />
          <ThemeToggler size={32} />
          <ThemeToggler size={48} />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const CustomLabelsThemeToggler = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
          <ThemeToggler 
            showLabel 
            lightLabel="Day Mode" 
            darkLabel="Night Mode" 
          />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const CustomChildrenThemeToggler = () => {
  const handleToggle = (newTheme: ThemeMode) => {
    // eslint-disable-next-line no-console
    console.log(`Theme switched to: ${newTheme}`);
  };

  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
          <ThemeToggler onToggle={handleToggle}>
            <div style={{ 
              padding: '10px 16px',
              backgroundColor: 'var(--colors-primary-default)',
              color: 'var(--colors-text-inverse)',
              borderRadius: 'var(--borders-radius-medium)',
              fontWeight: 'var(--typography-font-weight-medium)'
            }}>
              Switch Theme
            </div>
          </ThemeToggler>
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};