import { gql } from 'apollo-server';

export const typeDefs = gql`
    type Product {
        id: ID!
        name: String!
        price: Float!
        category: String!
    }

    type Query {
        products: [Product!]!
        product(id: ID!): Product
    }

    type Mutation {
        createProduct(name: String!, price: Float!, category: String!): Product
        updateProduct(id: ID!, name: String, price: Float, category: String): Product
        deleteProduct(id: ID!): String
    }
`