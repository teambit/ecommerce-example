import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Header } from './header.js';
import styles from './header.module.scss';

describe('Header', () => {
  it('should render the logo with default props', () => {
    const { container } = render(
      <MockProvider>
        <Header />
      </MockProvider>
    );

    const logo = container.querySelector(`.${styles.logoWrapper}`);
    expect(logo).toBeInTheDocument();
  });

  it('should render the navigation links', () => {
    const { container } = render(
      <MockProvider>
        <Header />
      </MockProvider>
    );

    const navList = container.querySelector(`.${styles.navList}`);
    expect(navList).toBeInTheDocument();

    const navItems = container.querySelectorAll(`.${styles.navItem}`);
    expect(navItems.length).toBe(4);
  });

  it('should render the user bar when provided', () => {
    const UserBar = () => <div>User Bar Content</div>;
    const { container } = render(
      <MockProvider>
        <Header userBar={<UserBar />} />
      </MockProvider>
    );

    const userBar = container.querySelector(`.${styles.userBar}`);
    expect(userBar).toBeInTheDocument();
    expect(userBar?.textContent).toBe('User Bar Content');
  });
});