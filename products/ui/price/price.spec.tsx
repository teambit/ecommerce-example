import React from 'react';
import { render } from '@testing-library/react';
import { Price } from './price.js';
import styles from './price.module.scss';

describe('Price Component', () => {
  it('should render the price with default currency USD', () => {
    const { container } = render(<Price price={99.99} />);
    const priceElement = container.querySelector(`.${styles.price}`);
    expect(priceElement).toHaveTextContent('$99.99');
  });

  it('should render the price with specified currency EUR', () => {
    const { container } = render(<Price price={89.99} currency="EUR" />);
    const priceElement = container.querySelector(`.${styles.price}`);
    expect(priceElement).toHaveTextContent('€89.99');
  });

  it('should render with original price strikethrough when discounted', () => {
    const { container } = render(<Price price={79.99} originalPrice={129.99} isDiscounted={true} currency="USD" />);
    const originalPriceElement = container.querySelector(`.${styles.originalPrice}`);
    const priceElement = container.querySelector(`.${styles.price}`);

    expect(originalPriceElement).toHaveTextContent('$129.99');
    expect(priceElement).toHaveTextContent('$79.99');
  });
});