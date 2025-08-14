/* eslint-disable @typescript-eslint/no-shadow */
import { useState, useEffect } from 'react';
import { gql, useQuery, useMutation, useApolloClient } from '@apollo/client';
import { User } from '@shop-online/sports-shoes-platform.entities.user';
import { UseAuthOptions, AuthState } from './use-auth-types.js';

// Query to get the current logged-in user
const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    getCurrentUser {
      id
      username
      email
      createdAt
      updatedAt
    }
  }
`;

// Mutation to login a user
const LOGIN_USER = gql`
  mutation LoginUser($options: LoginUserOptions!) {
    loginUser(options: $options) {
      id
      username
      email
      createdAt
      updatedAt
    }
  }
`;

// Mutation to create a new user
const CREATE_USER = gql`
  mutation CreateUser($options: CreateUserOptions!) {
    createUser(options: $options) {
      id
      username
      email
      createdAt
      updatedAt
    }
  }
`;

// Mutation to logout a user
const LOGOUT_USER = gql`
  mutation LogoutUser {
    logoutUser
  }
`;

/**
 * A React hook for managing authentication state
 * 
 * @param options - Optional configuration options
 * @returns Authentication state and methods
 */
export function useAuth(options?: UseAuthOptions): AuthState {
  const [user, setUser] = useState<User | undefined>(options?.mockData);
  const client = useApolloClient();

  // Query for current user
  const { data, loading, error: queryError } = useQuery(GET_CURRENT_USER, {
    skip: !!options?.mockData,
    fetchPolicy: 'network-only',
  });

  // Mutations
  const [loginUserMutation, { error: loginError }] = useMutation(LOGIN_USER);
  const [createUserMutation, { error: signupError }] = useMutation(CREATE_USER);
  const [logoutUserMutation, { error: logoutError }] = useMutation(LOGOUT_USER);

  // Get the combined error
  const error = queryError || loginError || signupError || logoutError;

  // Update user when query data changes
  useEffect(() => {
    if (data?.getCurrentUser) {
      setUser(User.from(data.getCurrentUser));
    }
  }, [data]);

  /**
   * Logs in a user with username/email and password
   * 
   * @param usernameOrEmail - Username or email of the user
   * @param password - User's password
   * @returns The logged in user
   */
  const login = async (usernameOrEmail: string, password: string): Promise<User> => {
    const variables = {
      options: {
        password,
        // Determine if input is email or username
        ...(usernameOrEmail.includes('@') 
          ? { email: usernameOrEmail } 
          : { username: usernameOrEmail }),
      }
    };

    const { data } = await loginUserMutation({ variables });
    
    if (data?.loginUser) {
      const loggedInUser = User.from(data.loginUser);
      setUser(loggedInUser);
      return loggedInUser;
    }
    
    throw new Error('Login failed');
  };

  /**
   * Registers a new user
   * 
   * @param username - Username for the new user
   * @param email - Email address for the new user
   * @param password - Password for the new user
   * @returns The newly created user
   */
  const signup = async (username: string, email: string, password: string): Promise<User> => {
    const { data } = await createUserMutation({
      variables: {
        options: {
          username,
          email,
          password,
        },
      },
    });

    if (data?.createUser) {
      const newUser = User.from(data.createUser);
      setUser(newUser);
      return newUser;
    }
    
    throw new Error('Signup failed');
  };

  /**
   * Logs out the current user
   */
  const logout = async (): Promise<void> => {
    await logoutUserMutation();
    setUser(undefined);
    // Reset Apollo cache to clear any user-specific data
    await client.resetStore();
  };

  return {
    user,
    loading: loading && !options?.mockData,
    error: error ? new Error(error.message) : undefined,
    login,
    signup,
    logout,
  };
}