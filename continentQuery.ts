import { gql } from 'graphql-request'

export const continentQuery = gql`
query Continents {
  continents {
    countries {
      emoji
      languages {
        name
        native
      }
      native
      name
      currency
    }
    name
  }
}`

