import { useContext } from 'react';
import { MockContext } from './mock-provider-context.js';

/**
 * Hook to determine whether a component
 * is running in a mocked context.
 * 
 * @returns Boolean indicating if the component is running in mock mode
 */
export function useIsMock(): boolean {
  const isMock = useContext(MockContext);
  return Boolean(isMock);
}