const AddCommentUseCase = require('../AddCommentUseCase');
const ThreadNotFoundError = require('../../../Commons/exceptions/ThreadNotFoundError');
const AddComment = require('../../../Domains/comments/entities/AddComment');

describe('AddCommentUseCase', () => {
  it('should throw ThreadNotFoundError if thread does not exist', async () => {
    // Arrange
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(false),
    };
    const mockCommentRepository = {
      addComment: jest.fn(),
    };

    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const payload = {
      threadId: 'thread-xyz',
      content: 'Komentar gagal',
      owner: 'user-123',
    };

    // Act & Assert
    await expect(useCase.execute(payload)).rejects.toThrow(ThreadNotFoundError);
    expect(mockThreadRepository.checkThreadExists).toBeCalledWith(payload.threadId);
    expect(mockCommentRepository.addComment).not.toBeCalled();
  });

  it('should orchestrate the add comment action correctly when thread exists', async () => {
    // Arrange
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(true),
    };
    const mockCommentRepository = {
      addComment: jest.fn().mockImplementation((comment) => {
        // Simulasi AddedCommentResponse
        return {
          id: comment.id,
          content: comment.content,
          owner: comment.owner,
          threadId: comment.threadId,
          date: comment.date,
          is_delete: comment.is_delete,
        };
      }),
    };

    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const payload = {
      threadId: 'thread-123',
      content: 'Sebuah komentar',
      owner: 'user-123',
    };

    // Act
    const result = await useCase.execute(payload);

    // Assert
    expect(mockThreadRepository.checkThreadExists).toBeCalledWith(payload.threadId);
    expect(mockCommentRepository.addComment).toBeCalledWith(expect.any(AddComment));

    expect(result).toEqual({
      id: expect.stringMatching(/^comment-\d+$/),
      content: payload.content,
      owner: payload.owner,
      threadId: payload.threadId,
      date: expect.any(String),
      is_delete: false,
    });

    // Validasi tanggal valid
    expect(new Date(result.date).toString()).not.toBe('Invalid Date');
  });

  // -------------------- Edge Cases --------------------
  it('should throw error when payload is completely empty', async () => {
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(true),
    };
    const mockCommentRepository = {
      addComment: jest.fn(),
    };
    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    await expect(useCase.execute({})).rejects.toThrow('REGISTERED_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY');
  });

  it('should throw error when payload is missing owner property', async () => {
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(true),
    };
    const mockCommentRepository = {
      addComment: jest.fn(),
    };
    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const payload = {
      threadId: 'thread-123',
      content: 'Komentar tanpa owner',
      // owner hilang
    };

    await expect(useCase.execute(payload)).rejects.toThrow('REGISTERED_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY');
  });

  it('should throw error when payload has wrong data type', async () => {
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(true),
    };
    const mockCommentRepository = {
      addComment: jest.fn(),
    };
    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const payload = {
      threadId: 123, // salah tipe
      content: 'Komentar dengan tipe salah',
      owner: 'user-123',
    };

    await expect(useCase.execute(payload)).rejects.toThrow('REGISTERED_COMMENT.NOT_MEET_DATA_TYPE_SPECIFICATION');
  });

  it('should throw error when content is empty string', async () => {
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(true),
    };
    const mockCommentRepository = {
      addComment: jest.fn(),
    };
    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const payload = {
      threadId: 'thread-123',
      content: '   ', // hanya spasi
      owner: 'user-123',
    };

    await expect(useCase.execute(payload)).rejects.toThrow('REGISTERED_COMMENT.CONTENT_CANNOT_BE_EMPTY');
  });
});
