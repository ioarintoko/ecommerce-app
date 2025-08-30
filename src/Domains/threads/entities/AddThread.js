const InvariantError = require('../../../Commons/exceptions/InvariantError');

class AddThread {
  constructor(payload) {
    // 1. Cek apakah payload valid
    if (!payload || typeof payload !== 'object') {
      throw new InvariantError('REGISTERED_THREAD.NOT_CONTAIN_NEEDED_PROPERTY');
    }

    const { id, title, body, owner, date } = payload;

    // 2. Cek apakah properti yang dibutuhkan ada
    if (title === undefined || body === undefined || owner === undefined) {
      throw new InvariantError('REGISTERED_THREAD.NOT_CONTAIN_NEEDED_PROPERTY');
    }

    // 3. Cek tipe data
    if (typeof title !== 'string' || typeof body !== 'string') {
      throw new InvariantError('REGISTERED_THREAD.DATA_FORMAT_NOT_PROPER');
    }

    // 4. Cek apakah body kosong
    if (body.trim() === '') {
      throw new InvariantError('REGISTERED_THREAD.BODY_CANNOT_BE_EMPTY');
    }

    this.id = id;
    this.title = title;
    this.body = body;
    this.owner = owner;
    this.date = date;
  }
}

module.exports = AddThread;
