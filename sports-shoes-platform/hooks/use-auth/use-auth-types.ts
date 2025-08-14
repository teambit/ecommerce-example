import { User } from '@shop-online/sports-shoes-platform.entities.user';

/**
 * Options for the useAuth hook
 */
export type UseAuthOptions = {
  /**
   * Optional mock data for testing
   */
  mockData?: User;
};

/**
 * State returned by the useAuth hook
 */
export type AuthState = {
  /**
   * The currently authenticated user or undefined if not authenticated
   */
  user?: User;
  
  /**
   * Flag indicating if authentication data is being loaded
   */
  loading: boolean;
  
  /**
   * Any error that occurred during authentication
   */
  error?: Error;
  
  /**
   * Function to log in a user with username/email and password
   */
  login: (usernameOrEmail: string, password: string) => Promise<User>;
  
  /**
   * Function to register a new user
   */
  signup: (username: string, email: string, password: string) => Promise<User>;
  
  /**
   * Function to log out the current user
   */
  logout: () => Promise<void>;
};