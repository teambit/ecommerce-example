import React from 'react';
import { render, screen } from '@testing-library/react';
import { Card } from './card.js';
import styles from './card.module.scss';

describe('Card Component', () => {
  it('should render the card with children', () => {
    const { container } = render(
      <Card>
        <div>Test Content</div>
      </Card>
    );

    expect(container.querySelector(`.${styles.cardContent}`)).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should render the card with a title', () => {
    const { container } = render(<Card title="Test Title" />);

    expect(container.querySelector(`.${styles.cardTitle}`)).toBeInTheDocument();
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('should apply interactive styles when interactive prop is true', () => {
    const { container } = render(<Card interactive />);

    expect(container.querySelector(`.${styles.interactive}`)).toBeInTheDocument();
  });
});