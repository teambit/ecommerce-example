import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Logo } from './logo.js';
import styles from './logo.module.scss';

describe('Logo Component', () => {
  it('should render the default logo with name and slogan', () => {
    const { container } = render(
      <MemoryRouter>
        <Logo />
      </MemoryRouter>
    );

    expect(container.querySelector(`.${styles.name}`)?.textContent).toBe('ShoeSpot');
    expect(container.querySelector(`.${styles.slogan}`)?.textContent).toBe('Run Your Way');
  });

  it('should render the custom logo with provided name and slogan', () => {
    const { container } = render(
      <MemoryRouter>
        <Logo name="CustomShoes" slogan="Step into Style" />
      </MemoryRouter>
    );

    expect(container.querySelector(`.${styles.name}`)?.textContent).toBe('CustomShoes');
    expect(container.querySelector(`.${styles.slogan}`)?.textContent).toBe('Step into Style');
  });

  it('should render the minimal logo without text', () => {
    const { container } = render(
      <MemoryRouter>
        <Logo minimal size={50} />
      </MemoryRouter>
    );

    expect(container.querySelector(`.${styles.logoContainer}`)?.classList.contains(styles.minimal)).toBe(true);
    expect(container.querySelector(`.${styles.name}`)).toBeNull();
    expect(container.querySelector(`.${styles.slogan}`)).toBeNull();
  });
});