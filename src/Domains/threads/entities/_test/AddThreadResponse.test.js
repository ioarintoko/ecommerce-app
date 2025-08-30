const AddThreadResponse = require('../AddThreadResponse');

describe('AddThreadResponse entity', () => {
  it('should throw error when payload does not contain needed properties', () => {
    const payload = { id: 'thread-123', title: 'judul' }; // owner missing

    expect(() => new AddThreadResponse(payload))
      .toThrowError('ADD_THREAD_RESPONSE.NOT_CONTAIN_NEEDED_PROPERTY');
  });

  it('should create AddThreadResponse object correctly', () => {
    const payload = {
      id: 'thread-123',
      title: 'Sebuah Judul',
      owner: 'user-xyz',
    };

    const response = new AddThreadResponse(payload);

    expect(response.id).toEqual(payload.id);
    expect(response.title).toEqual(payload.title);
    expect(response.owner).toEqual(payload.owner);
  });
});
