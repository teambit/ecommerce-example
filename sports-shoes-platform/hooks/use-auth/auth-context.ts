import { createContext, useContext } from 'react';
import { User } from '@shop-online/sports-shoes-platform.entities.user';

export type AuthContextValue = {
  /**
   * The currently authenticated user, or undefined if not authenticated
   */
  user?: User;
}

export const AuthContext = createContext<AuthContextValue>({});

/**
 * A hook that returns the current authenticated user
 * @returns The current authenticated user or undefined if not authenticated
 */
export function useMe(): User | undefined {
  const authContext = useContext(AuthContext);
  return authContext.user;
}