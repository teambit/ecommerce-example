import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Homepage } from './homepage.js';
import styles from './homepage.module.scss';

describe('Homepage Component', () => {
  it('should render the hero section with default props', () => {
    const { container } = render(
      <MockProvider>
        <Homepage />
      </MockProvider>
    );

    const heroTitle = container.querySelector(`.${styles.heroSection} h1`);
    expect(heroTitle).toBeInTheDocument();
    expect(heroTitle).toHaveTextContent('Elevate Your Performance With Premium Sports Footwear');
  });

  it('should render the features section with default props', () => {
    const { container } = render(
      <MockProvider>
        <Homepage />
      </MockProvider>
    );
    const featuresTitle = container.querySelector(`.${styles.featuresSection} h2`);
    expect(featuresTitle).toBeInTheDocument();
    expect(featuresTitle).toHaveTextContent('Performance Technologies');
  });

  it('should render the footer section with default props', () => {
    const { container } = render(
      <MockProvider>
        <Homepage />
      </MockProvider>
    );
    const footerCopyright = container.querySelector(`.${styles.footerSection} p`);
    expect(footerCopyright).toBeInTheDocument();
  });
});