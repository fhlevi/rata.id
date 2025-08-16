import { gql } from 'apollo-server';

export const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    price: Float!
    description: String
    category: String
  }

  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Order {
    id: ID!
    user: User!
    products: [Product!]!
    totalPrice: Float!
  }

  type Query {
    products: [Product!]!
    product(id: ID!): Product
    users: [User!]!
    order(id: ID!): Order
  }
`;