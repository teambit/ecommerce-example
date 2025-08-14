export type PlainUser = {
  /**
   * Unique identifier for the user.
   */
  id: string;

  /**
   * User's email address.
   */
  email: string;

  /**
   * User's username.
   */
  username: string;

  /**
   * User's display name.
   */
  name?: string;

  /**
   * URL to user's avatar image.
   */
  avatar?: string;

  /**
   * User's assigned roles.
   */
  roles?: string[];

  /**
   * Timestamp when user was created.
   */
  createdAt?: string;

  /**
   * Timestamp when user was last updated.
   */
  updatedAt?: string;
}

export class User {
  constructor(
    /**
     * Unique identifier for the user.
     */
    readonly id: string,

    /**
     * User's email address.
     */
    readonly email: string,

    /**
     * User's username.
     */
    readonly username: string,

    /**
     * User's display name.
     */
    readonly name?: string,

    /**
     * URL to user's avatar image.
     */
    readonly avatar?: string,

    /**
     * User's assigned roles.
     */
    readonly roles?: string[],

    /**
     * Timestamp when user was created.
     */
    readonly createdAt?: string,

    /**
     * Timestamp when user was last updated.
     */
    readonly updatedAt?: string,
  ) {}

  /**
   * Serialize a User into a plain object.
   */
  toObject(): PlainUser {
    return {
      id: this.id,
      email: this.email,
      username: this.username,
      name: this.name,
      avatar: this.avatar,
      roles: this.roles,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  /**
   * Create a User object from a plain object.
   */
  static from(plainUser: PlainUser): User {
    return new User(
      plainUser.id,
      plainUser.email,
      plainUser.username,
      plainUser.name,
      plainUser.avatar,
      plainUser.roles,
      plainUser.createdAt,
      plainUser.updatedAt
    );
  }
}