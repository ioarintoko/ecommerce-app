const AddComment = require('../AddComment');
const InvariantError = require('../../../../Commons/exceptions/InvariantError');

describe('AddComment entity', () => {
  const validPayload = {
    id: 'comment-123',
    content: 'Komentar valid',
    owner: 'user-456',
    threadId: 'thread-789',
    date: '2025-07-26T12:00:00.000Z',
    is_delete: false,
  };

  it('should create AddComment object correctly when given valid payload', () => {
    const comment = new AddComment(validPayload);

    expect(comment.id).toEqual(validPayload.id);
    expect(comment.content).toEqual(validPayload.content);
    expect(comment.owner).toEqual(validPayload.owner);
    expect(comment.threadId).toEqual(validPayload.threadId);
    expect(comment.date).toEqual(validPayload.date);
    expect(comment.is_delete).toEqual(validPayload.is_delete);
  });

  it('should throw error when payload is empty', () => {
    expect(() => new AddComment({})).toThrowError('PAYLOAD_CANNOT_BE_EMPTY');
  });

  it('should throw error when missing required properties', () => {
    const payload = { ...validPayload };
    delete payload.threadId;

    expect(() => new AddComment(payload)).toThrowError('REGISTERED_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY');
  });

  it('should throw error when data types are incorrect', () => {
    const invalidPayload = {
      ...validPayload,
      is_delete: 'false', // should be boolean
    };

    expect(() => new AddComment(invalidPayload)).toThrowError('REGISTERED_COMMENT.NOT_MEET_DATA_TYPE_SPECIFICATION');
  });

  it('should throw error when content is empty string', () => {
    const payload = {
      ...validPayload,
      content: '   ', // string kosong setelah trim
    };

    expect(() => new AddComment(payload)).toThrowError('REGISTERED_COMMENT.CONTENT_CANNOT_BE_EMPTY');
  });
});
