import React from 'react';
import { render } from '@testing-library/react';
import { Paragraph } from './paragraph.js';
import styles from './paragraph.module.scss';

describe('Paragraph Component', () => {
  it('should render the paragraph with default props', () => {
    const { container } = render(<Paragraph>Hello World</Paragraph>);
    const paragraphElement = container.querySelector(`.${styles.paragraph}`);
    expect(paragraphElement).toBeInTheDocument();
    expect(paragraphElement).toHaveTextContent('Hello World');
  });

  it('should apply size class correctly', () => {
    const { container } = render(<Paragraph size="large">Large Text</Paragraph>);
    const paragraphElement = container.querySelector(`.${styles.sizeLarge}`);
    expect(paragraphElement).toBeInTheDocument();
  });

  it('should apply alignment class correctly', () => {
    const { container } = render(<Paragraph align="center">Centered Text</Paragraph>);
    const paragraphElement = container.querySelector(`.${styles.alignCenter}`);
    expect(paragraphElement).toBeInTheDocument();
  });
});