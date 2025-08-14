import { describe, it, expect } from 'vitest';
import { User } from './user.js';

describe('User', () => {
  it('should create a User instance from a plain object', () => {
    const plainUser = {
      id: '123',
      email: 'test@example.com',
      username: 'testuser',
    };
    const user = User.from(plainUser);
    expect(user).toBeInstanceOf(User);
    expect(user.id).toBe('123');
    expect(user.email).toBe('test@example.com');
    expect(user.username).toBe('testuser');
  });

  it('should serialize a User instance to a plain object', () => {
    const user = new User('123', 'test@example.com', 'testuser');
    const plainUser = user.toObject();
    expect(plainUser.id).toBe('123');
    expect(plainUser.email).toBe('test@example.com');
    expect(plainUser.username).toBe('testuser');
  });

  it('should handle optional fields when creating a User', () => {
    const plainUser = {
      id: '123',
      email: 'test@example.com',
      username: 'testuser',
      name: 'Test User',
      avatar: 'https://example.com/avatar.jpg',
      roles: ['admin'],
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-02T00:00:00.000Z'
    };
    const user = User.from(plainUser);
    expect(user.name).toBe('Test User');
    expect(user.avatar).toBe('https://example.com/avatar.jpg');
    expect(user.roles).toEqual(['admin']);
    expect(user.createdAt).toBe('2024-01-01T00:00:00.000Z');
    expect(user.updatedAt).toBe('2024-01-02T00:00:00.000Z');
  });
});