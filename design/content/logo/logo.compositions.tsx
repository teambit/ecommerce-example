import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Link } from '@shop-online/design.navigation.link';
import { Logo } from './logo.js';

export const DefaultLogo = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <Logo />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const CustomBrand = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <Logo name="SneakersHub" slogan="Step into Greatness" />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const MinimalLogo = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <Logo minimal size={60} />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const LogoWithNavigation = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '16px', background: 'var(--colors-surface-primary)', borderRadius: 'var(--borders-radius-medium)' }}>
          <Logo href="/" size={50} />
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link href="/shoes">Shoes</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/sale">Sale</Link>
          </div>
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};