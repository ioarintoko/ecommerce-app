const AddThread = require('../AddThread');
const InvariantError = require('../../../../Commons/exceptions/InvariantError');

describe('AddThread entity', () => {
  it('should throw error when payload is not provided', () => {
    expect(() => new AddThread()).toThrowError('REGISTERED_THREAD.NOT_CONTAIN_NEEDED_PROPERTY');
  });

  it('should throw error when required properties are missing', () => {
    const payload = { title: 'Judul', body: 'Isi' }; // owner missing
    expect(() => new AddThread(payload)).toThrowError('REGISTERED_THREAD.NOT_CONTAIN_NEEDED_PROPERTY');
  });

  it('should throw error when title or body has incorrect type', () => {
    const payload = { title: 123, body: {}, owner: 'user-123' };
    expect(() => new AddThread(payload)).toThrowError('REGISTERED_THREAD.DATA_FORMAT_NOT_PROPER');
  });

  it('should throw error when body is empty string', () => {
    const payload = { title: 'Judul', body: '   ', owner: 'user-123' };
    expect(() => new AddThread(payload)).toThrowError('REGISTERED_THREAD.BODY_CANNOT_BE_EMPTY');
  });

  it('should create AddThread entity correctly with valid input', () => {
    const payload = {
      id: 'thread-001',
      title: 'Judul',
      body: 'Ini body',
      owner: 'user-123',
      date: '2025-07-26',
    };

    const thread = new AddThread(payload);

    expect(thread.id).toEqual(payload.id);
    expect(thread.title).toEqual(payload.title);
    expect(thread.body).toEqual(payload.body);
    expect(thread.owner).toEqual(payload.owner);
    expect(thread.date).toEqual(payload.date);
  });
});
