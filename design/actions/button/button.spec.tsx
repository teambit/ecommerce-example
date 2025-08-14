import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Button } from './button.js';
import styles from './button.module.scss';

describe('Button Component', () => {
  it('renders a button with the correct text', () => {
    const { container } = render(
      <MemoryRouter>
        <Button>Click Me</Button>
      </MemoryRouter>
    );
    const button = container.querySelector('button');
    expect(button).not.toBeNull();
    expect(button?.textContent).toBe('Click Me');
  });

  it('applies the primary appearance class', () => {
    const { container } = render(
      <MemoryRouter>
        <Button appearance="primary">Primary Button</Button>
      </MemoryRouter>
    );
    const button = container.querySelector('button');
    expect(button?.classList.contains(styles.primary)).toBe(true);
  });

  it('handles onClick event', () => {
    const onClick = vi.fn();
    const { container } = render(
      <MemoryRouter>
        <Button onClick={onClick}>Clickable Button</Button>
      </MemoryRouter>
    );
    const button = container.querySelector('button');
    fireEvent.click(button as Element);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders a Link when href is provided', () => {
    const { container } = render(
      <MemoryRouter>
        <Button href="/some-link">Link Button</Button>
      </MemoryRouter>
    );
    const link = container.querySelector('a');
    expect(link).not.toBeNull();
    expect(link?.getAttribute('href')).toBe('/some-link');
  });

  it('applies the disabled class when disabled is true', () => {
    const { container } = render(
      <MemoryRouter>
        <Button disabled>Disabled Button</Button>
      </MemoryRouter>
    );
    const button = container.querySelector('button');
    expect(button?.classList.contains(styles.disabled)).toBe(true);
  });
});