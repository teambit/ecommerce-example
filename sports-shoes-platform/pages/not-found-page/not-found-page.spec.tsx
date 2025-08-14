import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NotFoundPage } from './not-found-page.js';
import styles from './not-found-page.module.scss';

describe('NotFoundPage', () => {
  it('should render the default title and description', () => {
    const { container } = render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>
    );

    const titleElement = container.querySelector(`.${styles.heading}`);
    const descriptionElement = container.querySelector(`.${styles.description}`);

    expect(titleElement).toHaveTextContent('404 - Page Not Found');
    expect(descriptionElement).toHaveTextContent('Sorry, we couldn\'t find the page you\'re looking for. Please check the URL or return to our homepage to continue shopping for your perfect sports shoes.');
  });

  it('should render custom title and description', () => {
    const customTitle = 'Custom Title';
    const customDescription = 'Custom Description';

    const { container } = render(
      <MemoryRouter>
        <NotFoundPage title={customTitle} description={customDescription} />
      </MemoryRouter>
    );

    const titleElement = container.querySelector(`.${styles.heading}`);
    const descriptionElement = container.querySelector(`.${styles.description}`);

    expect(titleElement).toHaveTextContent(customTitle);
    expect(descriptionElement).toHaveTextContent(customDescription);
  });

  it('should render the custom home link text', () => {
    const customHomeLinkText = 'Custom Home Link';
    const { container } = render(
      <MemoryRouter>
        <NotFoundPage homeLinkText={customHomeLinkText} />
      </MemoryRouter>
    );

    const homeLinkElement = container.querySelector(`.${styles.homeLink}`);

    expect(homeLinkElement).toHaveTextContent(customHomeLinkText);
  });
});