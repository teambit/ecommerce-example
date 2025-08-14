import { GqlSchema } from '@bitdev/symphony.backends.backend-server';
import { gql } from 'graphql-tag';
import type { SearchNode } from './search.node.runtime.js';

export function searchGqlSchema(searchMain: SearchNode): GqlSchema {
  return {
    typeDefs: gql`
      type SearchResult {
        id: ID!
        title: String
        description: String
      }

      input SearchOptions {
        query: String
        limit: Int
        offset: Int
        searchType: String
      }

      input IndexOptions {
        indexName: String
      }

      type Query {
        search(options: SearchOptions): [SearchResult]
        index(options: IndexOptions): [SearchResult]
      }
    `,
    resolvers: {
      Query: {
        search: async (_obj, args, context) => {
          const user = context.session?.user;
          const {options} = args;
          const searchResults = await searchMain.search(options, user);
          return searchResults.map(result => result.toObject());
        },
        index: async (_obj, args, context) => {
          const user = context.session?.user;
          const {options} = args;
          const searchResults = await searchMain.index(options, user);
          return searchResults.map(result => result.toObject());
        }
      }
    }
  };
}