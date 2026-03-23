class Message {
  constructor(text) {
    this.text = text;
  }
}

class User {
  constructor(id, email, name, passwordHash, createdAt) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.passwordHash = passwordHash;
    this.createdAt = createdAt;
  }
}

module.exports = { Message, User };
