// /Domains/comments/errors/ThreadNotFoundError.js
class ThreadNotFoundError extends Error {
    constructor(message) {
      super(message);
      this.name = 'ThreadNotFoundError';
    }
  }
  
  module.exports = ThreadNotFoundError;
  