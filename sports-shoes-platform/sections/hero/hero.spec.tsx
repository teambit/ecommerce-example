import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Hero } from './hero.js';
import styles from './hero.module.scss';

describe('Hero Component', () => {
  it('should render the title and subtitle', () => {
    const { container } = render(
      <MemoryRouter>
        <Hero title="Test Title" subtitle="Test Subtitle" />
      </MemoryRouter>
    );

    expect(container.querySelector(`.${styles.title}`)?.textContent).toBe('Test Title');
    expect(container.querySelector(`.${styles.subtitle}`)?.textContent).toBe('Test Subtitle');
  });

  it('should render the CTA button with the correct text', () => {
    const { container } = render(
      <MemoryRouter>
        <Hero ctaText="Shop Now" />
      </MemoryRouter>
    );

    expect(container.querySelector('a')?.textContent).toBe('Shop Now');
  });

  it('should render the hero image with the correct alt text', () => {
    const { container } = render(
      <MemoryRouter>
        <Hero imageUrl="test-image.jpg" imageAlt="Test Image" />
      </MemoryRouter>
    );

    const image = container.querySelector('img');
    expect(image).toBeInTheDocument();
    expect(image?.getAttribute('alt')).toBe('Test Image');
  });
});