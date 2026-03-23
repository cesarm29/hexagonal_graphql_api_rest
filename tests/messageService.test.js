const { MessageService } = require('../src/usecases/messageService');

class MockMessageRepository {
  async getMessage() {
    return { text: 'Mocked message' };
  }
}

describe('MessageService', () => {
  let service;
  let mockRepo;

  beforeEach(() => {
    mockRepo = new MockMessageRepository();
    service = new MessageService(mockRepo);
  });

  test('fetchMessage should return message from repository', async () => {
    const message = await service.fetchMessage();
    expect(message.text).toBe('Mocked message');
  });
});