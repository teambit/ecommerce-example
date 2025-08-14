import React from 'react';
import { render } from '@testing-library/react';
import { MockProvider } from './mock-provider.js';
import { useIsMock } from './use-is-mock.js';

describe('MockProvider', () => {
  it('renders children within the MockProvider', () => {
    const { container } = render(
      <MockProvider>
        <div>Hello World</div>
      </MockProvider>
    );
    expect(container.querySelector('div')).toHaveTextContent('Hello World');
  });

  it('provides a mock context value', () => {
    const TestComponent = () => {
      const isMock = useIsMock();
      return <div>Is Mock: {isMock ? 'Yes' : 'No'}</div>;
    };

    const { container } = render(
      <MockProvider>
        <TestComponent />
      </MockProvider>
    );

    expect(container.querySelector('div')).toHaveTextContent('Is Mock: Yes');
  });

  it('renders without a theme when noTheme is true', () => {
    const { container } = render(
      <MockProvider noTheme>
        <div>No Theme</div>
      </MockProvider>
    );
    expect(container.querySelector('div')).toHaveTextContent('No Theme');
  });
});