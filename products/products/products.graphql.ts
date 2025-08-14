import { GqlSchema } from '@bitdev/symphony.backends.backend-server';
import { gql } from 'graphql-tag';
import type { ProductsNode } from './products.node.runtime.js';

export function productsGqlSchema(productsMain: ProductsNode): GqlSchema {
  return {
    typeDefs: gql`
      type Product {
        id: ID!
        name: String
        description: String
        price: Float
        categoryId: ID
      }

      type ProductCategory {
        id: ID!
        name: String
        description: String
      }

      input ListProductsOptions {
        limit: Int
        offset: Int
        sortBy: String
        sortDirection: String
        filter: String
      }

      input CreateProductOptions {
        name: String!
        description: String
        price: Float!
        categoryId: ID
      }

      input UpdateProductOptions {
        id: ID!
        name: String
        description: String
        price: Float
        categoryId: ID
      }

      input DeleteProductOptions {
        id: ID!
      }

      input GetProductOptions {
        id: ID!
      }

      input ListProductCategoriesOptions {
        limit: Int
        offset: Int
        sortBy: String
        sortDirection: String
        filter: String
      }

      input CreateProductCategoryOptions {
        name: String!
        description: String
      }

      input UpdateProductCategoryOptions {
        id: ID!
        name: String
        description: String
      }

      input DeleteProductCategoryOptions {
        id: ID!
      }

      input GetProductCategoryOptions {
        id: ID!
      }

      type Query {
        listProducts(options: ListProductsOptions): [Product]
        getProduct(options: GetProductOptions!): Product
        listProductCategories(options: ListProductCategoriesOptions): [ProductCategory]
        getProductCategory(options: GetProductCategoryOptions!): ProductCategory
      }

      type Mutation {
        createProduct(options: CreateProductOptions!): Product
        updateProduct(options: UpdateProductOptions!): Product
        deleteProduct(options: DeleteProductOptions!): Product
        createProductCategory(options: CreateProductCategoryOptions!): ProductCategory
        updateProductCategory(options: UpdateProductCategoryOptions!): ProductCategory
        deleteProductCategory(options: DeleteProductCategoryOptions!): ProductCategory
      }
    `,
    resolvers: {
      Query: {
        listProducts: async (_source, { options }, _context) => {
          const products = await productsMain.listProducts(options);
          return products.map((product) => product.toObject());
        },
        getProduct: async (_source, { options }, _context) => {
          const product = await productsMain.getProduct(options);
          return product?.toObject();
        },
        listProductCategories: async (_source, { options }, _context) => {
          const productCategories = await productsMain.listProductCategories(options);
          return productCategories.map((category) => category.toObject());
        },
        getProductCategory: async (_source, { options }, _context) => {
          const productCategory = await productsMain.getProductCategory(options);
          return productCategory?.toObject();
        },
      },
      Mutation: {
        createProduct: async (_source, { options }, context) => {
          const user = context.session?.user;
          const product = await productsMain.createProduct(options, user);
          return product.toObject();
        },
        updateProduct: async (_source, { options }, context) => {
          const user = context.session?.user;
          const product = await productsMain.updateProduct(options, user);
          return product.toObject();
        },
        deleteProduct: async (_source, { options }, context) => {
          const user = context.session?.user;
          const product = await productsMain.deleteProduct(options, user);
          return product.toObject();
        },
        createProductCategory: async (_source, { options }, context) => {
          const user = context.session?.user;
          const productCategory = await productsMain.createProductCategory(options, user);
          return productCategory.toObject();
        },
        updateProductCategory: async (_source, { options }, context) => {
          const user = context.session?.user;
          const productCategory = await productsMain.updateProductCategory(options, user);
          return productCategory.toObject();
        },
        deleteProductCategory: async (_source, { options }, context) => {
          const user = context.session?.user;
          const productCategory = await productsMain.deleteProductCategory(options, user);
          return productCategory.toObject();
        },
      },
    },
  };
}