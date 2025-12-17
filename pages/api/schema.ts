// graphql/schema.ts
import { gql } from "apollo-server-micro";

export const typeDefs = gql`
  type FAQ {
    id: ID!
    question: String!
    answer: String!
  }

  type Query {
    faqs(question: String): [FAQ!]!
  }
`;
