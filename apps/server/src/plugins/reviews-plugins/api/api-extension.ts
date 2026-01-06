import gql from 'graphql-tag';

export const shopApiExtensions = gql`
  type Review implements Node {
    id: ID!
    createdAt: DateTime!
    updatedAt: DateTime!
    rating: Int!
    comment: String!
    state: String!
  }

  extend type Mutation {
    submitReview(productId: ID!, rating: Int!, comment: String!): Review!
  }

  extend type Product {
    reviews: [Review!]!
  }
`;