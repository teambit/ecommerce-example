import { GqlSchema } from '@bitdev/symphony.backends.backend-server';
import { gql } from 'graphql-tag';
import type { ShoppingCartNode } from './shopping-cart.node.runtime.js';

export function shoppingCartGqlSchema(shoppingCartNode: ShoppingCartNode): GqlSchema {
  return {
    typeDefs: gql`
      type Cart {
        id: ID!
        items: [CartItem]
        total: Float
      }

      type CartItem {
        id: ID!
        productId: String
        quantity: Int
        price: Float
      }

      input AddItemToCartOptions {
        productId: String!
        quantity: Int!
      }

      input UpdateCartItemOptions {
        itemId: ID!
        quantity: Int!
      }

      input RemoveCartItemOptions {
        itemId: ID!
      }

      type Query {
        getCart: Cart
      }

      type Mutation {
        addItemToCart(options: AddItemToCartOptions!): Cart
        updateCartItem(options: UpdateCartItemOptions!): Cart
        removeCartItem(options: RemoveCartItemOptions!): Cart
        clearCart: Cart
      }
    `,
    resolvers: {
      Query: {
        getCart: async (_source, _args, context) => {
          const user = context.session?.user;
          if (!user) return null;
          const cart = await shoppingCartNode.getCart(user);
          return cart?.toObject() || null;
        },
      },
      Mutation: {
        addItemToCart: async (_source, { options }, context) => {
          const user = context.session?.user;
          if (!user) return null;
          const cart = await shoppingCartNode.addItemToCart(options, user);
          return cart.toObject();
        },
        updateCartItem: async (_source, { options }, context) => {
          const user = context.session?.user;
          if (!user) return null;
          const cart = await shoppingCartNode.updateCartItem(options, user);
          return cart.toObject();
        },
        removeCartItem: async (_source, { options }, context) => {
          const user = context.session?.user;
          if (!user) return null;
          const cart = await shoppingCartNode.removeCartItem(options, user);
          return cart.toObject();
        },
        clearCart: async (_source, _args, context) => {
          const user = context.session?.user;
          if (!user) return null;
          const cart = await shoppingCartNode.clearCart(user);
          return cart.toObject();
        },
      },
    },
  };
}