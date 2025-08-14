import { GqlSchema } from '@bitdev/symphony.backends.backend-server';
import { gql } from 'graphql-tag';
import type { SportsShoesPlatformNode } from './sports-shoes-platform.node.runtime.js';

export function sportsShoesPlatformGqlSchema(sportsShoesPlatformMain: SportsShoesPlatformNode): GqlSchema {
  return {
    typeDefs: gql`
      type User {
        id: ID!
        username: String
        email: String
        createdAt: String
        updatedAt: String
      }

      type PlatformManifest {
        name: String
        version: String
        description: String
      }

      input CreateUserOptions {
        username: String!
        email: String!
        password: String!
      }

      input LoginUserOptions {
        username: String
        email: String
        password: String!
      }

      input UpdateUserOptions {
        username: String
        email: String
      }

      input GetUserOptions {
        id: ID
        username: String
        email: String
      }

      input ListUsersOptions {
        limit: Int
        offset: Int
        search: String
      }

      type Query {
        getUser(options: GetUserOptions): User
        listUsers(options: ListUsersOptions): [User]
        getPlatformManifest: PlatformManifest
        getCurrentUser: User
      }

      type Mutation {
        createUser(options: CreateUserOptions!): User
        loginUser(options: LoginUserOptions!): User
        logoutUser: Boolean
        updateUser(options: UpdateUserOptions!): User
      }
    `,
    resolvers: {
      Query: {
        getUser: async (_, args, context) => {
          const user = await sportsShoesPlatformMain.getUser(args.options, context.session?.user);
          return user?.toObject();
        },
        listUsers: async (_, args, context) => {
          const users = await sportsShoesPlatformMain.listUsers(args.options, context.session?.user);
          return users.map(user => user.toObject());
        },
        getPlatformManifest: async () => {
          return sportsShoesPlatformMain.getPlatformManifest();
        },
        getCurrentUser: async (_, __, context) => {
          if (!context.session?.user) return null;
          const user = await sportsShoesPlatformMain.getUser({id: context.session.user.id});
          return user?.toObject();
        }
      },
      Mutation: {
        createUser: async (_, args) => {
          const user = await sportsShoesPlatformMain.createUser(args.options);
          return user.toObject();
        },
        loginUser: async (_, args, context) => {
          const user = await sportsShoesPlatformMain.loginUser(args.options);
           if (!user) throw new Error('login failed');
          context.session.user = user;
          return user.toObject();
        },
        logoutUser: async (_, __, context) => {
          if (!context.session?.user) return false;
          sportsShoesPlatformMain.logoutUser(context.session.user);
          delete context.session.user;
          return true;
        },
        updateUser: async (_, args, context) => {
          if (!context.session?.user) throw new Error('Unauthorized');
          const user = await sportsShoesPlatformMain.updateUser(args.options, context.session.user);
          return user.toObject();
        }
      }
    }
  };
}