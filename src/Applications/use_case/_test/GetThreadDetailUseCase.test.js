const GetThreadDetailUseCase = require('../GetThreadDetailUseCase.js');

describe('GetThreadDetailUseCase', () => {
  it('should orchestrate the get thread detail use case properly', async () => {
    // Arrange
    const mockThreadRepository = {
      getThreadById: jest.fn().mockResolvedValue({
        id: 'thread-123',
        title: 'Sebuah thread',
        body: 'Isi dari thread',
        date: '2025-07-25T00:00:00.000Z',
        username: 'userA',
      }),
    };

    const mockCommentRepository = {
      getCommentsByThreadId: jest.fn().mockResolvedValue([
        {
          id: 'comment-1',
          username: 'userB',
          date: '2025-07-25T01:00:00.000Z',
          content: 'Komentar pertama',
          is_delete: false,
        },
        {
          id: 'comment-2',
          username: 'userC',
          date: '2025-07-25T02:00:00.000Z',
          content: 'Komentar kedua',
          is_delete: true,
        },
      ]),
    };

    const useCase = new GetThreadDetailUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const threadId = 'thread-123';

    // Act
    const result = await useCase.execute(threadId);

    // Assert
    expect(mockThreadRepository.getThreadById).toBeCalledWith(threadId);
    expect(mockCommentRepository.getCommentsByThreadId).toBeCalledWith(threadId);

    expect(result).toEqual({
      id: 'thread-123',
      title: 'Sebuah thread',
      body: 'Isi dari thread',
      date: '2025-07-25T00:00:00.000Z',
      username: 'userA',
      comments: [
        {
          id: 'comment-1',
          username: 'userB',
          date: '2025-07-25T01:00:00.000Z',
          content: 'Komentar pertama',
        },
        {
          id: 'comment-2',
          username: 'userC',
          date: '2025-07-25T02:00:00.000Z',
          content: '**komentar telah dihapus**',
        },
      ],
    });
  });
});
