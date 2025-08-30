const ThreadNotFoundError = require("../../Commons/exceptions/ThreadNotFoundError");
const AddComment = require("../../Domains/comments/entities/AddComment");

class AddCommentUseCase {
  constructor({ threadRepository, commentRepository }) {
    this._threadRepository = threadRepository;
    this._commentRepository = commentRepository;
  }

  async execute({ threadId, content, owner }) {
    // Cek apakah thread ada
    const isThreadExist = await this._threadRepository.checkThreadExists(threadId);
    if (!isThreadExist) {
      // Throw domain-specific error instead of HTTP error
      throw new ThreadNotFoundError('Thread tidak ditemukan');
    }

    // Create a new comment object with all required fields
    const id = `comment-${new Date().getTime()}`;
    const date = new Date().toISOString();
    const is_delete = false;

    // Validasi dan buat entitas komentar
    const addedComment = new AddComment({
      id,
      content,
      owner,
      threadId,
      date,
      is_delete,
    });

    // Save the comment to the repository
    return this._commentRepository.addComment(addedComment);
  }
}

module.exports = AddCommentUseCase;
