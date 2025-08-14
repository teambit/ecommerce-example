import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { mockUser, User } from '@shop-online/sports-shoes-platform.entities.user';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { vi } from 'vitest';
import { gql } from '@apollo/client';
import { useAuth } from './use-auth.js';

const mockGetCurrentUser = (user: User | null) => ({
  request: {
    query: gql`
      query GetCurrentUser {
        getCurrentUser {
          id
          username
          email
          createdAt
          updatedAt
        }
      }
    `,
  },
  result: {
    data: user ? { getCurrentUser: user.toObject() } : { getCurrentUser: null },
  },
});

const mockLoginUser = (user: User) => ({
  request: {
    query: gql`
      mutation LoginUser($options: LoginUserOptions!) {
        loginUser(options: $options) {
          id
          username
          email
          createdAt
          updatedAt
        }
      }
    `,
    variables: {
      options: {
        username: user.username,
        password: 'password',
      },
    },
  },
  result: {
    data: { loginUser: user.toObject() },
  },
});

describe('useAuth', () => {
  it('should return the authenticated user from mock data', () => {
    const mockData = mockUser({ username: 'testuser' });
    const { result } = renderHook(() => useAuth({ mockData }), {
      wrapper: ({ children }) => (
        <MockProvider mocks={[mockGetCurrentUser(mockData)]}>
          {children}
        </MockProvider>
      ),
    });

    expect(result.current.user?.username).toBe('testuser');
  });

  it('should login a user', async () => {
    const mockData = mockUser({ username: 'testuser' });
    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => (
        <MockProvider mocks={[mockLoginUser(mockData)]}>
          {children}
        </MockProvider>
      ),
    });

    let loggedInUser: User | undefined;
    await act(async () => {
      loggedInUser = await result.current.login(mockData.username, 'password');
    });

    expect(loggedInUser?.username).toBe('testuser');
  });
});