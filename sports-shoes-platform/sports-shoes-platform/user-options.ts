export type CreateUserOptions = {
  username: string;
  email: string;
  password: string;
};

export type LoginUserOptions = {
  username?: string;
  email?: string;
  password: string;
};

export type UpdateUserOptions = {
  name?: string;
  password?: string;
  avatar?: string;
  username?: string;
  email?: string;
};

export type GetUserOptions = {
  id?: string;
  email?: string;
  username?: string;
};

export type ListUsersOptions = {
  offset?: number;
  limit?: number;
  search?: string;
};

export type PlatformManifest = {
  name: string;
  version: string;
  description: string;
};