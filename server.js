const express = require('express');
const createRestApp = require('./src/adapters/restAdapter');
const createGraphQLServer = require('./src/adapters/graphqlAdapter');
const { InMemoryMessageRepository, InMemoryUserRepository } = require('./src/infrastructure/inMemoryMessageRepository');
const { MessageService, UserService } = require('./src/usecases/messageService');

async function startServer() {
  const restApp = createRestApp();
  const messageRepo = new InMemoryMessageRepository();
  const userRepo = new InMemoryUserRepository();
  const messageService = new MessageService(messageRepo);
  const userService = new UserService(userRepo);

  const graphQLServer = createGraphQLServer(messageService, userService);
  await graphQLServer.start();
  graphQLServer.applyMiddleware({ app: restApp, path: '/graphql' });

  restApp.listen(4000, () => {
    console.log('hexagonal_graphql_api_rest listening on http://0.0.0.0:4000');
    console.log(`GraphQL endpoint: http://0.0.0.0:4000${graphQLServer.graphqlPath}`);
  });
}

startServer();
