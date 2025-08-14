import React from 'react';
import { render, screen } from '@testing-library/react';
import { SectionLayout } from './section-layout.js';
import styles from './section-layout.module.scss';

describe('SectionLayout', () => {
  it('should render title, subtitle, and content', () => {
    const titleText = 'Test Title';
    const subtitleText = 'Test Subtitle';
    const contentText = 'Test Content';

    const { container } = render(
      <SectionLayout title={titleText} subtitle={subtitleText}>
        <div>{contentText}</div>
      </SectionLayout>
    );

    const titleElement = container.querySelector(`.${styles.title}`);
    const subtitleElement = container.querySelector(`.${styles.subtitle}`);
    const contentElement = container.querySelector(`.${styles.content}`);

    expect(titleElement?.textContent).toBe(titleText);
    expect(subtitleElement?.textContent).toBe(subtitleText);
    expect(contentElement?.textContent).toBe(contentText);
  });

  it('should apply background and alignment classes correctly', () => {
    const { container } = render(
      <SectionLayout background="primary" align="center">
        <div>Test Content</div>
      </SectionLayout>
    );

    const sectionElement = container.querySelector(`.${styles.section}`);
    expect(sectionElement?.classList.contains(styles.backgroundPrimary)).toBe(true);
    expect(sectionElement?.classList.contains(styles.alignCenter)).toBe(true);
  });

  it('should render caption when provided', () => {
    const captionText = 'Test Caption';

    const { container } = render(
      <SectionLayout caption={captionText}>
        <div>Test Content</div>
      </SectionLayout>
    );
    
    const captionElement = container.querySelector(`.${styles.caption}`);
    expect(captionElement?.textContent).toBe(captionText);
  });
});