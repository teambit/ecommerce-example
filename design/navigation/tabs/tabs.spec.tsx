import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Tabs } from './tabs.js';
import styles from './tabs.module.scss';

describe('Tabs', () => {
  const items = [
    { id: 'tab1', label: 'Tab 1', content: <div>Content 1</div> },
    { id: 'tab2', label: 'Tab 2', content: <div>Content 2</div> },
    { id: 'tab3', label: 'Tab 3', content: <div>Content 3</div>, disabled: true },
  ];

  it('should render the tabs', () => {
    const { container } = render(
      <MemoryRouter>
        <Tabs items={items} />
      </MemoryRouter>
    );
    expect(container.querySelectorAll(`.${styles.tabItem}`).length).toBe(items.length);
  });

  it('should display the content of the active tab', () => {
    const { container } = render(
      <MemoryRouter>
        <Tabs items={items} defaultActiveId="tab2" />
      </MemoryRouter>
    );
    expect(container.querySelector(`.${styles.tabContent}`).textContent).toBe('Content 2');
  });

  it('should switch tabs when a tab is clicked', () => {
    const { container } = render(
      <MemoryRouter>
        <Tabs items={items} />
      </MemoryRouter>
    );

    const tab2Button = container.querySelector(`[id="tab-tab2"]`) as HTMLButtonElement;
    fireEvent.click(tab2Button);
    expect(container.querySelector(`.${styles.tabContent}`).textContent).toBe('Content 2');
  });

  it('should not switch tabs when a disabled tab is clicked', () => {
    const { container } = render(
      <MemoryRouter>
        <Tabs items={items} />
      </MemoryRouter>
    );

    const tab3Button = container.querySelector(`[id="tab-tab3"]`) as HTMLButtonElement;
    const initialContent = container.querySelector(`.${styles.tabContent}`).textContent;
    fireEvent.click(tab3Button);

    expect(container.querySelector(`.${styles.tabContent}`).textContent).toBe(initialContent);
  });
});