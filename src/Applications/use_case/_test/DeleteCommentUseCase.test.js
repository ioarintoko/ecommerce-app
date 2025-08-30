const DeleteCommentUseCase = require('../DeleteCommentUseCase.js');

describe('DeleteCommentUseCase', () => {
  it('should orchestrate the delete comment action correctly', async () => {
    // Arrange
    const mockThreadRepository = {
      checkThreadExists: jest.fn().mockResolvedValue(),
    };

    const mockCommentRepository = {
      verifyCommentOwner: jest.fn().mockResolvedValue(),
      deleteComment: jest.fn().mockResolvedValue(),
    };

    const useCase = new DeleteCommentUseCase({
      commentRepository: mockCommentRepository,
      threadRepository: mockThreadRepository,
    });

    const useCasePayload = {
      threadId: 'thread-123',
      commentId: 'comment-456',
      owner: 'user-789',
    };

    // Act
    await useCase.execute(useCasePayload);

    // Assert
    expect(mockThreadRepository.checkThreadExists).toHaveBeenCalledWith(useCasePayload.threadId);
    expect(mockCommentRepository.verifyCommentOwner).toHaveBeenCalledWith(
      useCasePayload.commentId,
      useCasePayload.owner
    );
    expect(mockCommentRepository.deleteComment).toHaveBeenCalledWith(useCasePayload.commentId);
  });

  it('should throw error if useCasePayload missing required properties', async () => {
    const useCase = new DeleteCommentUseCase({
      commentRepository: {},
      threadRepository: {},
    });

    await expect(useCase.execute({})).rejects.toThrow();
  });
});
