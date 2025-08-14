import React from 'react';
import { render } from '@testing-library/react';
import { Heading } from './heading.js';
import styles from './heading.module.scss';

describe('Heading component', () => {
  it('renders the correct HTML tag based on level prop', () => {
    const { container } = render(<Heading level={1}>Heading</Heading>);
    expect(container.querySelector('h1')).toBeInTheDocument();
  });

  it('renders the correct HTML tag for level 2', () => {
    const { container } = render(<Heading level={2}>Heading</Heading>);
    expect(container.querySelector('h2')).toBeInTheDocument();
  });

  it('renders the correct HTML tag for level 6', () => {
    const { container } = render(<Heading level={6}>Heading</Heading>);
    expect(container.querySelector('h6')).toBeInTheDocument();
  });

  it('applies the correct visual level class', () => {
    const { container } = render(<Heading level={2} visualLevel={1}>Heading</Heading>);
    const heading = container.querySelector('h2');
    expect(heading).toHaveClass(styles.level1);
  });

  it('renders children correctly', () => {
    const { getByText } = render(<Heading level={1}>Test Heading</Heading>);
    expect(getByText('Test Heading')).toBeInTheDocument();
  });

  it('applies custom className when provided', () => {
    const { container } = render(<Heading level={1} className="custom-class">Heading</Heading>);
    const heading = container.querySelector('h1');
    expect(heading).toHaveClass('custom-class');
  });
});