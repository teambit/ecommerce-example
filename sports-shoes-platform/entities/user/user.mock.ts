import { v4 as uuidv4 } from 'uuid';
import { User, PlainUser } from './user.js';

/**
 * Create a mock user with optional overrides.
 */
export function mockUser(override: Partial<PlainUser> = {}): User {
  const now = new Date().toISOString();
  
  const defaultUser: PlainUser = {
    id: uuidv4(),
    email: 'user@example.com',
    username: 'user123',
    name: 'Test User',
    avatar: 'https://via.placeholder.com/150',
    roles: ['customer'],
    createdAt: now,
    updatedAt: now,
    ...override
  };

  return User.from(defaultUser);
}

/**
 * Generate an array of mock users.
 */
export function mockUsers(count = 5): User[] {
  return Array.from({ length: count }, (_, index) => {
    return mockUser({
      id: uuidv4(),
      email: `user${index + 1}@example.com`,
      username: `user${index + 1}`,
      name: `Test User ${index + 1}`
    });
  });
}