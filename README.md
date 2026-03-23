# hexagonal_graphql_api_rest

Microservicio Node.js con GraphQL (Apollo Server) + REST endpoint + CRUD de usuarios con JWT.

## Ejecutar

```sh
cd C:\test\hexagonal_graphql_api_rest
docker-compose up --build
```

## Tests

```sh
npm install
npm test
```

## Endpoints

### REST
- `GET /health`

### GraphQL
- `POST /graphql` - GraphQL endpoint

## Queries y Mutations

### Queries
- `query { health }`
- `query { message { text } }`
- `query { me { id email name } }` (con auth)
- `query { users { id email name } }` (con auth)

### Mutations
- `mutation { createUser(email: "...", name: "...", password: "...") { id email name } }`
- `mutation { login(email: "...", password: "...") { accessToken user { id } } }`
- `mutation { updateUser(id: "...", name: "...", email: "...") { id email name } }` (con auth, solo propio)
- `mutation { deleteUser(id: "...") }` (con auth, solo propio)

## Ejemplos GraphQL

Crear usuario:
```graphql
mutation {
  createUser(email: "user@example.com", name: "User", password: "pass123") {
    id
    email
    name
  }
}
```

Login:
```graphql
mutation {
  login(email: "user@example.com", password: "pass123") {
    accessToken
    user {
      id
    }
  }
}
```

Usar token en headers: `Authorization: Bearer <token>`

### REST
- `GET /health`

### GraphQL
- `POST /graphql` - GraphQL endpoint

## Queries y Mutations

### Queries
- `query { health }`
- `query { message { text } }`
- `query { me { id email name } }` (con auth)
- `query { users { id email name } }` (con auth)

### Mutations
- `mutation { createUser(email: "...", name: "...", password: "...") { id email name } }`
- `mutation { login(email: "...", password: "...") { accessToken user { id } } }`
- `mutation { updateUser(id: "...", name: "...", email: "...") { id email name } }` (con auth, solo propio)
- `mutation { deleteUser(id: "...") }` (con auth, solo propio)

## Ejemplos GraphQL

Crear usuario:
```graphql
mutation {
  createUser(email: "user@example.com", name: "User", password: "pass123") {
    id
    email
    name
  }
}
```

Login:
```graphql
mutation {
  login(email: "user@example.com", password: "pass123") {
    accessToken
    user {
      id
    }
  }
}
```

Usar token en headers: `Authorization: Bearer <token>`
