const DeleteComment = require('../../../../Domains/comments/entities/DeleteComment');
const InvariantError = require('../../../../Commons/exceptions/InvariantError');

describe('DeleteComment entity', () => {
  it('should throw error when payload does not contain needed property', () => {
    // Missing id
    expect(() => new DeleteComment({ owner: 'user-123' }))
      .toThrowError('DELETE_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY');

    // Missing owner
    expect(() => new DeleteComment({ id: 'comment-123' }))
      .toThrowError('DELETE_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY');
  });

  it('should throw error when payload properties are not string', () => {
    const payload = {
      id: 123, // should be string
      owner: true, // should be string
    };

    expect(() => new DeleteComment(payload))
      .toThrowError('DELETE_COMMENT.NOT_MEET_DATA_TYPE_SPECIFICATION');
  });

  it('should throw error when string properties are empty or only spaces', () => {
    const payloads = [
      { id: '   ', owner: 'user-123' },
      { id: 'comment-123', owner: '' },
      { id: '', owner: '   ' },
    ];

    payloads.forEach((payload) => {
      expect(() => new DeleteComment(payload))
        .toThrowError('DELETE_COMMENT.NOT_CONTAIN_VALID_VALUE');
    });
  });

  it('should create DeleteComment object correctly when payload is valid', () => {
    const payload = {
      id: 'comment-123',
      owner: 'user-123',
    };

    const deleteComment = new DeleteComment(payload);

    expect(deleteComment).toBeInstanceOf(DeleteComment);
    expect(deleteComment.id).toEqual(payload.id);
    expect(deleteComment.owner).toEqual(payload.owner);
  });
});
