import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { CartIcon } from './cart-icon.js';
import styles from './cart-icon.module.scss';

describe('CartIcon', () => {
  it('should render the cart icon with default props', () => {
    const { container } = render(
      <MockProvider>
        <CartIcon />
      </MockProvider>
    );
    const cartIconElement = container.querySelector(`.${styles.cartIcon}`);
    expect(cartIconElement).toBeInTheDocument();
  });

  it('should display the item count badge when itemCount is greater than 0', () => {
    const { container } = render(
      <MockProvider>
        <CartIcon itemCount={5} />
      </MockProvider>
    );
    const badgeElement = container.querySelector(`.${styles.badge}`);
    expect(badgeElement).toBeInTheDocument();
    expect((badgeElement as HTMLSpanElement).textContent).toBe('5');
  });

  it('should not display the item count badge when showBadge is false', () => {
    const { container } = render(
      <MockProvider>
        <CartIcon itemCount={5} showBadge={false} />
      </MockProvider>
    );
    const badgeElement = container.querySelector(`.${styles.badge}`);
    expect(badgeElement).not.toBeInTheDocument();
  });
});