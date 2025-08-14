import { ReactNode } from 'react';

/**
 * Properties for the MockProvider component
 */
export type MockProviderProps = {
  /**
   * Sets the component children.
   */
  children?: ReactNode;

  /**
   * Do not use the memory router.
   */
  noRouter?: boolean;

  /**
   * Do not use the theme.
   */
  noTheme?: boolean;

  /**
   * Apollo mock resolvers for testing GraphQL queries.
   */
  mocks?: any[];

  /**
   * Initial route for MemoryRouter.
   */
  initialRoute?: string;

  /**
   * Additional className for the provider.
   */
  className?: string;

  /**
   * Additional inline styles.
   */
  style?: React.CSSProperties;
};