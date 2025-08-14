import React from 'react';
import { render } from '@testing-library/react';
import { Flex } from './flex.js';
import styles from './flex.module.scss';

describe('Flex', () => {
  it('should render children', () => {
    const { container } = render(
      <Flex>
        <div>Item 1</div>
        <div>Item 2</div>
      </Flex>
    );
    expect(container.querySelector('div:nth-child(1)')).toBeInTheDocument();
    expect(container.querySelector('div:nth-child(2)')).toBeInTheDocument();
  });

  it('should apply direction class', () => {
    const { container } = render(<Flex direction="column"><div>Item</div></Flex>);
    expect(container.firstChild).toHaveClass(styles.directionColumn);
  });

  it('should apply justify content class', () => {
    const { container } = render(<Flex justifyContent="center"><div>Item</div></Flex>);
    expect(container.firstChild).toHaveClass(styles.justifyCenter);
  });
});