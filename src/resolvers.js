import { estudios, juegos } from "./data.js";

export const resolvers = {
  Query: {
    estudios: () => estudios,
    estudio: (_, { id }) => estudios.find((e) => e.id === id),

    juegos: (_, { genero, anio }) =>
      juegos.filter(
        (j) =>
          (genero === undefined || j.genero === genero) &&
          (anio === undefined || j.anio === anio)
      ),
    juego: (_, { id }) => juegos.find((j) => j.id === id)
  },

  Estudio: {
    juegos: (estudio) => juegos.filter((j) => j.estudioId === estudio.id)
  },

  Juego: {
    estudio: (juego) => estudios.find((e) => e.id === juego.estudioId)
  }
};
