// /Interfaces/http/api/threads/handler.js
class ThreadsHandler {
  constructor(container) {
    this._container = container;
    this.postThreadHandler = this.postThreadHandler.bind(this);
    this.postCommentHandler = this.postCommentHandler.bind(this);
    this.deleteCommentHandler = this.deleteCommentHandler.bind(this);
    this.getThreadByIdHandler = this.getThreadByIdHandler.bind(this);
  }

  async postThreadHandler(request, h) {
    const { id: owner } = request.auth.credentials; // <- Ini hanya tersedia jika user login

    const addThreadUseCase = this._container.getInstance('AddThreadUseCase');
    const addedThread = await addThreadUseCase.execute(request.payload, owner);

    if (!request.auth.isAuthenticated) {
      const response = h.response({
        status: 'fail',
        message: 'Anda harus login untuk mengakses resource ini',
      });
      response.code(401);
      return response;
    }

    const response = h.response({
      status: 'success',
      data: {
        addedThread,
      },
    });
    response.code(201);
    return response;
  }

  async postCommentHandler(request, h) {
    try {
      const { id: owner } = request.auth.credentials;
      const { threadId } = request.params;
      const { content } = request.payload;

      if (!request.auth.isAuthenticated) {
        return h.response({
          status: 'fail',
          message: 'Anda harus login untuk mengakses resource ini',
        }).code(401);
      }

      const addCommentUseCase = this._container.getInstance('AddCommentUseCase');
      const addedComment = await addCommentUseCase.execute({ threadId, content, owner });

      return h.response({
        status: 'success',
        data: { addedComment },
      }).code(201);
    } catch (error) {
      console.error(error.name);
      if (error.name === 'NotFoundError') {
        return h.response({
          status: 'fail',
          message: error.message,
        }).code(404);
      }

      if (error.name === 'InvariantError') {
        return h.response({
          status: 'fail',
          message: error.message,
        }).code(400);
      }

      console.error(error);
      return h.response({
        status: 'error',
        message: 'Terjadi kesalahan pada server',
      }).code(500);
    }
  }

  async deleteCommentHandler(request, h) {
    try {
      const { threadId, commentId } = request.params;
      const { id: owner } = request.auth.credentials;

      if (!request.auth.isAuthenticated) {
        return h.response({
          status: 'fail',
          message: 'Anda harus login untuk mengakses resource ini',
        }).code(401);
      }

      // Fetch the comment and validate if it exists.
      const deleteCommentUseCase = this._container.getInstance('DeleteCommentUseCase');
      // const comment = await deleteCommentUseCase.verifyCommentOwner(commentId);

      // if (!comment) {
      //   return h.response({
      //     status: 'fail',
      //     message: 'Komentar tidak ditemukan',
      //   }).code(404);
      // }

      // Check if the current user is the owner of the comment
      // if (comment.owner !== owner) {
      //   return h.response({
      //     status: 'fail',
      //     message: 'Anda tidak berhak menghapus komentar ini',
      //   }).code(403);
      // }

      // Proceed to delete the comment (soft delete).
      await deleteCommentUseCase.execute({ threadId, commentId, owner });

      return h.response({
        status: 'success',
      }).code(200);

    } catch (error) {
      console.error(error);
      if (error.name === 'AuthorizationError') {
        return h.response({
          status: 'fail',
          message: error.message,
        }).code(403);
      }

      if (error.name === 'NotFoundError') {
        return h.response({
          status: 'fail',
          message: error.message,
        }).code(404);
      }

      return h.response({
        status: 'error',
        message: 'Terjadi kesalahan pada server kami.',
      }).code(500);
    }
  }

  async getThreadByIdHandler(request, h) {
    try {
      const { threadId } = request.params;
  
      const getThreadDetailUseCase = this._container.getInstance('GetThreadDetailUseCase');
      const thread = await getThreadDetailUseCase.execute(threadId);
  
      return h.response({
        status: 'success',
        data: { thread },
      }).code(200);
  
    } catch (error) {
      console.error(error);
      if (error.name === 'NotFoundError') {
        return h.response({
          status: 'fail',
          message: error.message,
        }).code(404);
      }
  
      return h.response({
        status: 'error',
        message: 'Terjadi kesalahan pada server kami.',
      }).code(500);
    }
  }
  
}

module.exports = ThreadsHandler;
