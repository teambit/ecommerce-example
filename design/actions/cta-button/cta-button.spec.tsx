import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CtaButton } from './cta-button.js';
import styles from './cta-button.module.scss';

describe('CtaButton', () => {
  it('should render children correctly', () => {
    const { container } = render(
      <CtaButton>
        <span>Shop Now</span>
      </CtaButton>,
    );

    expect(container.querySelector('span')?.textContent).toBe('Shop Now');
  });

  it('should call onClick when clicked', () => {
    const onClick = vi.fn();
    const { container } = render(
      <CtaButton onClick={onClick}>Click Me</CtaButton>,
    );

    const button = container.querySelector('button');
    fireEvent.click(button as Element);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should render as a link when href is provided', () => {
    const { container } = render(
      <MemoryRouter>
        <CtaButton href="/test">Go to Test</CtaButton>
      </MemoryRouter>
    );

    const link = container.querySelector('a');
    expect(link).toBeInTheDocument();
    expect(link?.getAttribute('href')).toBe('/test');
  });

  it('should apply the primary class by default', () => {
    const { container } = render(<CtaButton>Click Me</CtaButton>);
    expect(container.querySelector('button')?.classList.contains(styles.primary)).toBe(true);
  });

  it('should apply the disabled class when disabled is true', () => {
    const { container } = render(<CtaButton disabled>Click Me</CtaButton>);
    const button = container.querySelector('button');
    expect(button?.hasAttribute('disabled')).toBe(true);
  });
});