import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import OrderIcon from './order-icon.js';

describe('OrderIcon', () => {
  it('should render the OrderIcon with default props', () => {
    const { container } = render(
      <MockProvider>
        <OrderIcon />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('title', 'Order');
  });

  it('should render the OrderIcon with custom size and color', () => {
    const { container } = render(
      <MockProvider>
        <OrderIcon size={32} color="var(--colors-primary-default)" />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '32');
    expect(svgElement).toHaveAttribute('height', '32');
    expect(svgElement).toHaveAttribute('fill', 'var(--colors-primary-default)');
  });

  it('should handle onClick event', () => {
    const onClick = vi.fn();
    render(
      <MockProvider>
        <OrderIcon onClick={onClick} />
      </MockProvider>
    );
    const svgElement = screen.getByTitle('Order');
    svgElement.click();
    expect(onClick).toHaveBeenCalled();
  });
});
