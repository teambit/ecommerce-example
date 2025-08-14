import React from 'react';
import { render } from '@testing-library/react';
import { Avatar } from './avatar.js';
import styles from './avatar.module.scss';

describe('Avatar', () => {
  it('should render an image avatar', () => {
    const { container } = render(<Avatar src="test.jpg" alt="Test Avatar" />);
    const img = container.querySelector('img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'test.jpg');
    expect(img).toHaveAttribute('alt', 'Test Avatar');
  });

  it('should render an avatar with initials', () => {
    const { container } = render(<Avatar initials="JD" alt="John Doe" />);
    const initialsSpan = container.querySelector(`.${styles.initials}`);
    expect(initialsSpan).toBeInTheDocument();
    expect(initialsSpan).toHaveTextContent('JD');
  });

  it('should apply the correct size class', () => {
    const { container } = render(<Avatar size="large" />);
    expect(container.firstChild).toHaveClass(styles.sizeLarge);
  });

  it('should apply the correct shape class', () => {
    const { container } = render(<Avatar shape="rounded" />);
    expect(container.firstChild).toHaveClass(styles.shapeRounded);
  });

  it('should apply the correct status class', () => {
    const { container } = render(<Avatar status="online" />);
    const statusSpan = container.querySelector(`.${styles.status}`);
    expect(statusSpan).toBeInTheDocument();
  });

  it('should apply the clickable class when onClick is provided', () => {
    const { container } = render(<Avatar onClick={() => {}} />);
    expect(container.firstChild).toHaveClass(styles.clickable);
  });
});