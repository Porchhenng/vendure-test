import gql from 'graphql-tag';

export const shopApiExtensions = gql`
  extend type Query {
    activeBanner(locationId: String!): String
  }
`;

export const adminApiExtensions = gql`
  extend type Mutation {
    setBannerText(locationId: String!, text: String!): String!
  }
`;