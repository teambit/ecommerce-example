// @ts-nocheck
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { MemoryRouter } from 'react-router-dom';
import { MockedProvider } from '@apollo/client/testing';
import { EmptyContainer } from './empty-container.js';
import { MockContext } from './mock-provider-context.js';
import { MockProviderProps } from './mock-provider-props-type.js';

/**
 * A mock provider for testing and previewing components
 * in the Sports Shoes Platform. Wraps components with necessary
 * providers including router, theme, and Apollo client.
 */
export function MockProvider({ 
  children, 
  noRouter, 
  noTheme, 
  mocks = [], 
  initialRoute = '/',
  className,
  style
}: MockProviderProps) {
  const Theme = noTheme ? EmptyContainer : ShopOnlineTheme;
  const Router = noRouter ? EmptyContainer : MemoryRouter;
  
  return (
    <MockContext.Provider value={true}>
      <Router initialEntries={[initialRoute ?? '/']}>
        <Theme initialTheme="light" className={className} style={style}>
          <MockedProvider mocks={mocks} addTypename={false} showWarnings={false}>
            {children}
          </MockedProvider>
        </Theme>
      </Router>
    </MockContext.Provider>
  );
}