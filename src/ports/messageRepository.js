class MessageRepository {
  async getMessage() {
    throw new Error('Not implemented');
  }
}

class UserRepository {
  async save(user) {
    throw new Error('Not implemented');
  }

  async findById(id) {
    throw new Error('Not implemented');
  }

  async findByEmail(email) {
    throw new Error('Not implemented');
  }

  async findAll() {
    throw new Error('Not implemented');
  }

  async update(user) {
    throw new Error('Not implemented');
  }

  async delete(id) {
    throw new Error('Not implemented');
  }
}

module.exports = { MessageRepository, UserRepository };
