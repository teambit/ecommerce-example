import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Footer } from './footer.js';
import styles from './footer.module.scss';

describe('Footer Component', () => {
  it('should render with default props', () => {
    const { container } = render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    expect(container.querySelector(`.${styles.footer}`)).toBeInTheDocument();
    expect(container.querySelector(`.${styles.brandName}`)).toHaveTextContent('ShoeSpot');
    expect(container.querySelector(`.${styles.copyright}`)).toBeInTheDocument();
  });

  it('should render custom brand name', () => {
    const brandName = "CustomBrand";
    const { container } = render(
      <MemoryRouter>
        <Footer brandName={brandName} />
      </MemoryRouter>
    );
    expect(container.querySelector(`.${styles.brandName}`)).toHaveTextContent(brandName);
  });

  it('should render within MockProvider', () => {
    const { container } = render(
      <MockProvider>
        <Footer brandName="MockBrand" />
      </MockProvider>
    );
    expect(container.querySelector(`.${styles.footer}`)).toBeInTheDocument();
    expect(container.querySelector(`.${styles.brandName}`)).toHaveTextContent('MockBrand');
  });
});