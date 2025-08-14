import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Dropdown } from './dropdown.js';
import styles from './dropdown.module.scss';

describe('Dropdown', () => {
  it('should open and close the dropdown when the trigger is clicked', () => {
    const { container } = render(
      <MemoryRouter>
        <Dropdown trigger={<button>Open Dropdown</button>}>
          <div>Dropdown Content</div>
        </Dropdown>
      </MemoryRouter>
    );

    const trigger = container.querySelector('button');
    fireEvent.click(trigger as Element);

    const content = container.querySelector(`.${styles.content}`);
    expect(content).toBeInTheDocument();

    fireEvent.click(trigger as Element);
    expect(content).not.toBeInTheDocument();
  });

  it('should close the dropdown when clicking outside', () => {
    const { container } = render(
      <MemoryRouter>
        <Dropdown trigger={<button>Open Dropdown</button>}>
          <div>Dropdown Content</div>
        </Dropdown>
      </MemoryRouter>
    );

    const trigger = container.querySelector('button');
    fireEvent.click(trigger as Element);

    const content = container.querySelector(`.${styles.content}`);
    expect(content).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(content).not.toBeInTheDocument();
  });

  it('should apply additional class names', () => {
    const { container } = render(
      <MemoryRouter>
        <Dropdown
          trigger={<button>Open Dropdown</button>}
          className="test-dropdown"
          contentClassName="test-content"
          triggerClassName="test-trigger"
        >
          <div>Dropdown Content</div>
        </Dropdown>
      </MemoryRouter>
    );

    const dropdown = container.querySelector(`.${styles.dropdown}`);
    expect(dropdown).toHaveClass('test-dropdown');

    const triggerWrapper = container.querySelector(`.${styles.trigger}`);
    expect(triggerWrapper).toHaveClass('test-trigger');

    fireEvent.click(triggerWrapper as Element);
    const content = container.querySelector(`.${styles.content}`);
    expect(content).toHaveClass('test-content');
  });
});