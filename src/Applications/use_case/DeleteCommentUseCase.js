class DeleteCommentUseCase {
    constructor({ commentRepository, threadRepository }) {
      this._commentRepository = commentRepository;
      this._threadRepository = threadRepository;
    }
  
    async execute(useCasePayload) {
      const { threadId, commentId, owner } = useCasePayload;
  
      // Pastikan thread ada
      await this._threadRepository.checkThreadExists(threadId);
      
      // Pastikan komentar ada dan dimiliki oleh pengguna
      await this._commentRepository.verifyCommentOwner(commentId, owner);
  
      // Lakukan soft delete
      await this._commentRepository.deleteComment(commentId);
    }
  }
  module.exports = DeleteCommentUseCase;
  