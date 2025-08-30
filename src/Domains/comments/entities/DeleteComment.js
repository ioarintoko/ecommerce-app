const InvariantError = require('../../../Commons/exceptions/InvariantError');

class DeleteComment {
  constructor(payload) {
    this._verifyPayload(payload);

    const { id, owner } = payload;
    this.id = id;
    this.owner = owner;
  }

  _verifyPayload({ id, owner }) {
  if (id === undefined || owner === undefined) {
    throw new InvariantError('DELETE_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY');
  }

  if (typeof id !== 'string' || typeof owner !== 'string') {
    throw new InvariantError('DELETE_COMMENT.NOT_MEET_DATA_TYPE_SPECIFICATION');
  }

  if (id.trim() === '' || owner.trim() === '') {
    throw new InvariantError('DELETE_COMMENT.NOT_CONTAIN_VALID_VALUE');
  }
}

}

module.exports = DeleteComment;
