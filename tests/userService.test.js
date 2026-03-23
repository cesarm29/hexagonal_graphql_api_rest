const { UserService } = require('../src/usecases/messageService');

class MockUserRepository {
  constructor() {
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

describe('UserService', () => {
  let service;
  let mockRepo;

  beforeEach(() => {
    mockRepo = new MockUserRepository();
    service = new UserService(mockRepo);
  });

  test('createUser should create a new user', async () => {
    const user = await service.createUser('test@example.com', 'Test User', 'password123');
    expect(user.email).toBe('test@example.com');
    expect(user.name).toBe('Test User');
    expect(user.passwordHash).toBeDefined();
  });

  test('createUser should throw error if email exists', async () => {
    await service.createUser('test@example.com', 'Test User', 'password123');
    await expect(service.createUser('test@example.com', 'Another User', 'password456')).rejects.toThrow('Email already exists');
  });

  test('authenticate should return user if credentials are correct', async () => {
    const createdUser = await service.createUser('test@example.com', 'Test User', 'password123');
    const authUser = await service.authenticate('test@example.com', 'password123');
    expect(authUser.id).toBe(createdUser.id);
  });

  test('authenticate should throw error if credentials are invalid', async () => {
    await expect(service.authenticate('nonexistent@example.com', 'password123')).rejects.toThrow('Invalid credentials');
  });

  test('getUser should return user by id', async () => {
    const createdUser = await service.createUser('test@example.com', 'Test User', 'password123');
    const user = await service.getUser(createdUser.id);
    expect(user.id).toBe(createdUser.id);
  });

  test('getAllUsers should return all users', async () => {
    await service.createUser('user1@example.com', 'User 1', 'pass1');
    await service.createUser('user2@example.com', 'User 2', 'pass2');
    const users = await service.getAllUsers();
    expect(users.length).toBe(2);
  });

  test('updateUser should update user details', async () => {
    const createdUser = await service.createUser('test@example.com', 'Test User', 'password123');
    const updatedUser = await service.updateUser(createdUser.id, 'Updated Name', 'updated@example.com');
    expect(updatedUser.name).toBe('Updated Name');
    expect(updatedUser.email).toBe('updated@example.com');
  });

  test('updateUser should throw error if user not found', async () => {
    await expect(service.updateUser('nonexistent', 'Name', 'email@example.com')).rejects.toThrow('User not found');
  });

  test('deleteUser should delete user', async () => {
    const createdUser = await service.createUser('test@example.com', 'Test User', 'password123');
    await service.deleteUser(createdUser.id);
    const user = await service.getUser(createdUser.id);
    expect(user).toBeNull();
  });

  test('deleteUser should throw error if user not found', async () => {
    await expect(service.deleteUser('nonexistent')).rejects.toThrow('User not found');
  });
});