const { ApolloServer, gql } = require('apollo-server-express');
const jwt = require('jsonwebtoken');

function createGraphQLServer(messageService, userService) {
  const typeDefs = gql`
    type Message {
      text: String
    }

    type User {
      id: ID!
      email: String!
      name: String!
      createdAt: String!
    }

    type AuthPayload {
      accessToken: String!
      user: User!
    }

    type Query {
      health: String
      message: Message
      me: User
      users: [User!]!
    }

    type Mutation {
      createUser(email: String!, name: String!, password: String!): User!
      login(email: String!, password: String!): AuthPayload!
      updateUser(id: ID!, name: String!, email: String!): User!
      deleteUser(id: ID!): String!
    }
  `;

  const resolvers = {
    Query: {
      health: () => 'ok',
      message: async () => await messageService.fetchMessage(),
      me: async (_, __, { user }) => {
        if (!user) throw new Error('Not authenticated');
        return await userService.getUser(user.id);
      },
      users: async (_, __, { user }) => {
        if (!user) throw new Error('Not authenticated');
        return await userService.getAllUsers();
      },
    },
    Mutation: {
      createUser: async (_, { email, name, password }) => {
        try {
          return await userService.createUser(email, name, password);
        } catch (error) {
          throw new Error(error.message);
        }
      },
      login: async (_, { email, password }) => {
        try {
          const user = await userService.authenticate(email, password);
          const token = jwt.sign({ id: user.id }, 'your-secret-key', { expiresIn: '24h' });
          return { accessToken: token, user };
        } catch (error) {
          throw new Error(error.message);
        }
      },
      updateUser: async (_, { id, name, email }, { user }) => {
        if (!user || user.id !== id) throw new Error('Not authorized');
        try {
          return await userService.updateUser(id, name, email);
        } catch (error) {
          throw new Error(error.message);
        }
      },
      deleteUser: async (_, { id }, { user }) => {
        if (!user || user.id !== id) throw new Error('Not authorized');
        try {
          await userService.deleteUser(id);
          return 'User deleted';
        } catch (error) {
          throw new Error(error.message);
        }
      },
    },
  };

  return new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      const token = req.headers.authorization?.replace('Bearer ', '');
      if (token) {
        try {
          const decoded = jwt.verify(token, 'your-secret-key');
          return { user: { id: decoded.id } };
        } catch (e) {
          // Invalid token
        }
      }
      return {};
    },
  });
}

module.exports = createGraphQLServer;
