import React from 'react';
import { render, screen } from '@testing-library/react';
import { ShopOnlineTheme } from './shop-online-theme.js';
import styles from './shop-online-theme.module.scss';

describe('ShopOnlineTheme', () => {
  it('renders with children', () => {
    const { container } = render(
      <ShopOnlineTheme>
        <div>Hello World</div>
      </ShopOnlineTheme>
    );

    expect(container.querySelector(`.${styles.shopOnlineTheme}`)).toBeInTheDocument();
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('applies the className', () => {
    const className = 'custom-class';
    const { container } = render(
      <ShopOnlineTheme className={className}>
        <div>Hello World</div>
      </ShopOnlineTheme>
    );

    expect(container.querySelector(`.${className}`)).toBeInTheDocument();
  });

  it('renders with initial theme', () => {
    const { container } = render(
      <ShopOnlineTheme initialTheme="dark">
        <div>Hello World</div>
      </ShopOnlineTheme>
    );

    expect(container.querySelector(`.${styles.shopOnlineTheme}`)).toBeInTheDocument();
  });
});