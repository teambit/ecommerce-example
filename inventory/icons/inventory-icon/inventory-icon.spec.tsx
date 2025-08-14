import React from 'react';
import { render } from '@testing-library/react';
import { InventoryIcon } from './inventory-icon.js';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import styles from './inventory-icon.module.scss';

describe('InventoryIcon', () => {
  it('should render the icon with default size and title', () => {
    const { container } = render(
      <MockProvider>
        <InventoryIcon />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '24');
    expect(svgElement).toHaveAttribute('height', '24');
    const titleElement = svgElement?.querySelector('title');
    expect(titleElement).toBeInTheDocument();
    expect(titleElement?.textContent).toBe('Inventory');
  });

  it('should render the icon with custom size', () => {
    const { container } = render(
      <MockProvider>
        <InventoryIcon size={32} title="Custom Inventory" />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '32');
    expect(svgElement).toHaveAttribute('height', '32');
    const titleElement = svgElement?.querySelector('title');
    expect(titleElement).toBeInTheDocument();
    expect(titleElement?.textContent).toBe('Custom Inventory');
  });

  it('should apply the custom class name', () => {
    const className = 'custom-class';
    const { container } = render(
      <MockProvider>
        <InventoryIcon className={className} />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveClass(styles.icon);
    expect(svgElement).toHaveClass(className);
  });
});