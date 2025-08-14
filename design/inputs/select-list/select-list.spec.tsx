import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { SelectList, Option } from './select-list.js';
import styles from './select-list.module.scss';

describe('SelectList', () => {
  const options: Option[] = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
  ];

  it('should render the select list with options', () => {
    const { container } = render(<SelectList options={options} placeholder="Select a fruit" />);
    const selectElement = container.querySelector(`.${styles.select}`);
    expect(selectElement).toBeInTheDocument();
  });

  it('should open the options list when the select is clicked', () => {
    const { container } = render(<SelectList options={options} placeholder="Select a fruit" />);
    const selectElement = container.querySelector(`.${styles.select}`);
    fireEvent.click(selectElement as Element);
    const optionsList = container.querySelector(`.${styles.options}`);
    expect(optionsList).toBeInTheDocument();
  });

  it('should call onChange when an option is selected', () => {
    const onChange = vi.fn();
    const { container } = render(<SelectList options={options} placeholder="Select a fruit" onChange={onChange} />);
    const selectElement = container.querySelector(`.${styles.select}`);
    fireEvent.click(selectElement as Element);
    const optionElement = container.querySelector(`.${styles.option}`);
    fireEvent.click(optionElement as Element);
    expect(onChange).toHaveBeenCalledWith('apple');
  });
});