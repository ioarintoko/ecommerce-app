class GetThreadDetailUseCase {
    constructor({ threadRepository, commentRepository }) {
      this._threadRepository = threadRepository;
      this._commentRepository = commentRepository;
    }
  
    async execute(threadId) {
      // Pastikan thread ada
      const thread = await this._threadRepository.getThreadById(threadId);
  // console.error(thread,'yoyoyo');
      // Ambil semua komentar
      const comments = await this._commentRepository.getCommentsByThreadId(threadId);
  
      // Format komentar
      thread.comments = comments.map((comment) => ({
        id: comment.id,
        username: comment.username,
        date: comment.date,
        content: comment.is_delete ? '**komentar telah dihapus**' : comment.content,
      }));
  
      return thread;
    }
  }
  
  module.exports = GetThreadDetailUseCase;
  