import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
    query GetProducts {
        products {
            id
            name
            price
            category
        }
    }`;

export const GET_PRODUCT = gql`
    query GetProducts($id: ID!) {
        id
        name
        price
        category
    }   
`;  