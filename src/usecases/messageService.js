const bcrypt = require('bcrypt');

class MessageService {
  constructor(messageRepository) {
    this.messageRepository = messageRepository;
  }

  async fetchMessage() {
    return await this.messageRepository.getMessage();
  }
}

class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async createUser(email, name, password) {
    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      throw new Error('Email already exists');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = {
      id: Date.now().toString(),
      email,
      name,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    await this.userRepository.save(user);
    return user;
  }

  async authenticate(email, password) {
    const user = await this.userRepository.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new Error('Invalid credentials');
    }
    return user;
  }

  async getUser(id) {
    return await this.userRepository.findById(id);
  }

  async getAllUsers() {
    return await this.userRepository.findAll();
  }

  async updateUser(id, name, email) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    if (email !== user.email) {
      const existing = await this.userRepository.findByEmail(email);
      if (existing) {
        throw new Error('Email already exists');
      }
    }
    user.name = name;
    user.email = email;
    await this.userRepository.update(user);
    return user;
  }

  async deleteUser(id) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    await this.userRepository.delete(id);
  }
}

module.exports = { MessageService, UserService };
