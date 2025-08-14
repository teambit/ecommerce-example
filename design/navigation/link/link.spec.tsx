import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Link } from './link.js';
import styles from './link.module.scss';

describe('Link Component', () => {
  it('should render an internal link with correct text and href', () => {
    const { container } = render(
      <MemoryRouter>
        <Link href="/products">Shop Products</Link>
      </MemoryRouter>
    );

    const linkElement = container.querySelector(`.${styles.link}`) as HTMLAnchorElement;
    expect(linkElement).toBeInTheDocument();
    expect(linkElement.textContent).toBe('Shop Products');
    expect(linkElement.getAttribute('href')).toBe('/products');
  });

  it('should render an external link with correct attributes', () => {
    const { container } = render(
      <MemoryRouter>
        <Link href="https://example.com" external target="_blank">
          Visit External Site
        </Link>
      </MemoryRouter>
    );

    const linkElement = container.querySelector(`.${styles.link}`) as HTMLAnchorElement;
    expect(linkElement).toBeInTheDocument();
    expect(linkElement.textContent).toBe('Visit External Site');
    expect(linkElement.getAttribute('href')).toBe('https://example.com');
    expect(linkElement.getAttribute('target')).toBe('_blank');
    expect(linkElement.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('should call onClick handler when clicked', () => {
    const onClick = vi.fn();
    const { container } = render(
      <MemoryRouter>
        <Link href="/cart" onClick={onClick}>
          View Cart
        </Link>
      </MemoryRouter>
    );

    const linkElement = container.querySelector(`.${styles.link}`) as HTMLAnchorElement;
    fireEvent.click(linkElement);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});