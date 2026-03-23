const { MessageRepository, UserRepository } = require('../ports/messageRepository');

class InMemoryMessageRepository extends MessageRepository {
  async getMessage() {
    return { text: 'Hello from hexagonal_graphql_api_rest' };
  }
}

class InMemoryUserRepository extends UserRepository {
  constructor() {
    super();
    this.users = new Map();
  }

  async save(user) {
    this.users.set(user.id, user);
  }

  async findById(id) {
    return this.users.get(id) || null;
  }

  async findByEmail(email) {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  }

  async findAll() {
    return Array.from(this.users.values());
  }

  async update(user) {
    if (this.users.has(user.id)) {
      this.users.set(user.id, user);
    } else {
      throw new Error('User not found');
    }
  }

  async delete(id) {
    if (this.users.has(id)) {
      this.users.delete(id);
    } else {
      throw new Error('User not found');
    }
  }
}

module.exports = { InMemoryMessageRepository, InMemoryUserRepository };
