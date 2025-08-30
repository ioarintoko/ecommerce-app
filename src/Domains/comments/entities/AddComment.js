const InvariantError = require('../../../Commons/exceptions/InvariantError');

class AddComment {
  constructor(payload) {
    this._verifyPayload(payload);

    const { id, content, owner, threadId, date, is_delete } = payload;
    this.id = id;
    this.content = content;
    this.owner = owner;
    this.threadId = threadId;
    this.date = date;
    this.is_delete = is_delete;
  }

  _verifyPayload(payload) {
    if (!payload || Object.keys(payload).length === 0) {
      throw new InvariantError('PAYLOAD_CANNOT_BE_EMPTY');
    }

    const { id, content, owner, threadId, date, is_delete } = payload;

    if (id === undefined || content === undefined || owner === undefined || threadId === undefined || date === undefined || is_delete === undefined) {
      throw new InvariantError('REGISTERED_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY');
    }

    if (typeof id !== 'string' || typeof content !== 'string' || typeof owner !== 'string' || typeof threadId !== 'string' || typeof date !== 'string' || typeof is_delete !== 'boolean') {
      throw new InvariantError('REGISTERED_COMMENT.NOT_MEET_DATA_TYPE_SPECIFICATION');
    }

    if (content.trim() === '') {
      throw new InvariantError('REGISTERED_COMMENT.CONTENT_CANNOT_BE_EMPTY');
    }
  }
}

module.exports = AddComment;
