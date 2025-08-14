import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { TextInput } from './text-input.js';
import styles from './text-input.module.scss';

describe('TextInput', () => {
  it('renders a text input with a label', () => {
    const { container } = render(<TextInput id="test-input" label="Test Label" />);
    const labelElement = container.querySelector(`.${styles.label}`) as HTMLLabelElement;
    const inputElement = container.querySelector(`.${styles.input}`) as HTMLInputElement;

    expect(labelElement).toBeInTheDocument();
    expect(labelElement).toHaveTextContent('Test Label');
    expect(inputElement).toBeInTheDocument();
    expect(inputElement.id).toBe('test-input');
  });

  it('updates the value when typing', () => {
    const onChange = vi.fn();
    const { container } = render(<TextInput id="test-input" onChange={onChange} />);
    const inputElement = container.querySelector(`.${styles.input}`) as HTMLInputElement;

    fireEvent.change(inputElement, { target: { value: 'new value' } });

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('displays an error message when error prop is provided', () => {
    const errorMessage = 'This field is required';
    const { container } = render(<TextInput id="test-input" error={errorMessage} />);
    const errorElement = container.querySelector(`.${styles.errorMessage}`) as HTMLDivElement;

    expect(errorElement).toBeInTheDocument();
    expect(errorElement).toHaveTextContent(errorMessage);
  });
});