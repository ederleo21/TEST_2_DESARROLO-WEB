export const typeDefs = `#graphql
  type Estudio {
    id: ID!
    nombre: String!
    pais: String
    juegos: [Juego!]!
  }

  type Juego {
    id: ID!
    titulo: String!
    anio: Int
    genero: String
    precio: Float
    estudio: Estudio!
  }

  type Query {
    estudios: [Estudio!]!
    estudio(id: ID!): Estudio

    juegos(genero: String, anio: Int): [Juego!]!
    juego(id: ID!): Juego
  }
`;
