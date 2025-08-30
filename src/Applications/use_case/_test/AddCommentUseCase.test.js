// src/Applications/use_case/_test/AddCommentUseCase.test.js

const AddCommentUseCase = require('../AddCommentUseCase.js');
const ThreadNotFoundError = require('../../../Commons/exceptions/ThreadNotFoundError.js');
const AddComment = require('../../../Domains/comments/entities/AddComment.js');

describe('AddCommentUseCase', () => {
  // -------------------- Error path: thread tidak ada --------------------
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
      content: 'Komentar apapun',
      owner: 'user-123',
    };

    // Act & Assert
    await expect(useCase.execute(payload)).rejects.toThrow(ThreadNotFoundError);
    expect(mockThreadRepository.checkThreadExists).toHaveBeenCalledWith('thread-xyz');
    expect(mockCommentRepository.addComment).not.toHaveBeenCalled();
  });

  // -------------------- Happy path --------------------
  it('should orchestrate add comment correctly when thread exists', async () => {
    // Arrange
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(true),
    };
    // Repository mengembalikan bentuk "AddedCommentResponse"
    const mockCommentRepository = {
      addComment: jest.fn().mockImplementation((commentEntity) => ({
        id: commentEntity.id,
        content: commentEntity.content,
        owner: commentEntity.owner,
        threadId: commentEntity.threadId,
        date: commentEntity.date,
        is_delete: commentEntity.is_delete,
      })),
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

    // Assert dependency calls
    expect(mockThreadRepository.checkThreadExists).toHaveBeenCalledWith(payload.threadId);
    expect(mockCommentRepository.addComment).toHaveBeenCalledWith(expect.any(AddComment));

    // Assert result shape
    expect(result).toEqual({
      id: expect.stringMatching(/^comment-\d+$/),
      content: payload.content,
      owner: payload.owner,
      threadId: payload.threadId,
      date: expect.any(String),
      is_delete: false,
    });
    expect(new Date(result.date).toString()).not.toBe('Invalid Date');
  });

  // -------------------- Edge cases SELARAS dengan entitas AddComment --------------------
  // Catatan:
  // - Validasi format/kekosongan field (kecuali thread exist) terjadi di entitas AddComment.
  // - Maka untuk menguji error entitas, mock threadExists = true agar lolos cek thread.

  it('should throw InvariantError when content is empty string (only spaces)', async () => {
    // Arrange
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

    // Act & Assert
    await expect(useCase.execute(payload))
      .rejects
      .toThrow('REGISTERED_COMMENT.CONTENT_CANNOT_BE_EMPTY');
    expect(mockCommentRepository.addComment).not.toHaveBeenCalled();
  });

  it('should throw InvariantError when payload missing owner property', async () => {
    // Arrange
    const mockThreadRepository = { checkThreadExists: jest.fn().mockResolvedValue(true) };
    const mockCommentRepository = { addComment: jest.fn() };
    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const payload = {
      threadId: 'thread-123',
      content: 'Komentar tanpa owner',
      // owner hilang
    };

    await expect(useCase.execute(payload))
      .rejects
      .toThrow('REGISTERED_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY');
    expect(mockCommentRepository.addComment).not.toHaveBeenCalled();
  });

  it('should throw InvariantError when payload has wrong data type (threadId not string)', async () => {
    // Arrange
    const mockThreadRepository = { checkThreadExists: jest.fn().mockResolvedValue(true) };
    const mockCommentRepository = { addComment: jest.fn() };
    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const payload = {
      threadId: 123, // salah tipe
      content: 'Komentar dengan tipe salah',
      owner: 'user-123',
    };

    await expect(useCase.execute(payload))
      .rejects
      .toThrow('REGISTERED_COMMENT.NOT_MEET_DATA_TYPE_SPECIFICATION');
    expect(mockCommentRepository.addComment).not.toHaveBeenCalled();
  });

  // Edge case spesifik yang kamu minta: "no threadId".
  // Dengan implementasi sekarang, ini akan jatuh ke cek thread -> false -> ThreadNotFoundError.
  it('should throw ThreadNotFoundError when payload has no threadId', async () => {
    // Arrange
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(false),
    };
    const mockCommentRepository = { addComment: jest.fn() };
    const useCase = new AddCommentUseCase({
      threadRepository: mockThreadRepository,
      commentRepository: mockCommentRepository,
    });

    const payload = {
      // threadId tidak di-provide
      content: 'Komentar tanpa threadId',
      owner: 'user-123',
    };

    // Act & Assert
    await expect(useCase.execute(payload)).rejects.toThrow(ThreadNotFoundError);
    expect(mockThreadRepository.checkThreadExists).toHaveBeenCalledWith(undefined);
    expect(mockCommentRepository.addComment).not.toHaveBeenCalled();
  });
});
