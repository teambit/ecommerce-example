import { createContext } from 'react';

/**
 * Context for the running in mock mode.
 */
export const MockContext = createContext<boolean>(false);