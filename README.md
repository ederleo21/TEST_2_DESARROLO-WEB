# API Videojuegos - GraphQL

API desarrollada con **Node.js** y **GraphQL (Apollo Server)**.

Caso de estudio: **Videojuegos**, con dos entidades relacionadas:

- **Estudio** (1) — **Juego** (N)

## Requisitos

- Node.js 18+

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

Abre **http://localhost:4000/** para usar Apollo Sandbox.

## Estructura

```
src/
├── data.js         Fuente de datos (arreglos)
├── schema.js       Schema GraphQL (typeDefs)
├── resolvers.js    Resolvers
└── index.js        Arranque del servidor
```

## Consultas de ejemplo

Todos los estudios con sus juegos:

```graphql
query {
  estudios {
    id
    nombre
    pais
    juegos {
      titulo
      anio
      genero
      precio
    }
  }
}
```

Un estudio específico:

```graphql
query {
  estudio(id: "1") {
    nombre
    juegos {
      titulo
    }
  }
}
```

Filtrar juegos por género o año:

```graphql
query {
  juegos(genero: "RPG") {
    titulo
    anio
    estudio {
      nombre
    }
  }
}
```

Un juego específico con su estudio:

```graphql
query {
  juego(id: "3") {
    titulo
    genero
    precio
    estudio {
      nombre
      pais
    }
  }
}
```
