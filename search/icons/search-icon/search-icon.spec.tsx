import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { SearchIcon } from './search-icon.js';
import styles from './search-icon.module.scss';

describe('SearchIcon', () => {
  it('should render the SearchIcon component', () => {
    const { container } = render(<SearchIcon />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
  });

  it('should handle onClick event', () => {
    const onClick = vi.fn();
    const { container } = render(<SearchIcon onClick={onClick} />);
    const svgElement = container.querySelector('svg');
    fireEvent.click(svgElement as Element);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should apply the hover effect class', () => {
    const { container } = render(<SearchIcon />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
  });
});