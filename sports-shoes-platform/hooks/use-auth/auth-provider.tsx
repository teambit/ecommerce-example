import React, { ReactNode } from 'react';
import { User } from '@shop-online/sports-shoes-platform.entities.user';
import { useAuth } from './use-auth.js';
import { AuthContext } from './auth-context.js';

export type AuthProviderProps = {
  /**
   * Children components to be rendered inside the provider
   */
  children?: ReactNode;

  /**
   * Optional user to use for mocking in tests
   */
  user?: User;
}

/**
 * Provider component that makes authentication state available to all child components
 */
export function AuthProvider({ children, user: mockUser }: AuthProviderProps) {
  const { user } = useAuth({ mockData: mockUser });
  
  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
}