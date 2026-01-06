import gql from 'graphql-tag';

export const shopApiExtensions = gql`
  type DeliveryEstimate {
    from: Int!
    to: Int!
  }

  extend type ProductVariant {
    delivery: DeliveryEstimate!
  }
}`;