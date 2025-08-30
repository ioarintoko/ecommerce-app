// src/Infrastructures/repository/ThreadRepositoryPostgres.js
const InvariantError = require('../../Commons/exceptions/InvariantError');
const NotFoundError = require('../../Commons/exceptions/NotFoundError');
const AddThread = require('../../Domains/threads/entities/AddThread');
const AddThreadResponse = require('../../Domains/threads/entities/AddThreadResponse');
const ThreadRepository = require('../../Domains/threads/ThreadRepository');

class ThreadRepositoryPostgres extends ThreadRepository {
  constructor(pool, idGenerator) {
    super();
    this._pool = pool;
    this._idGenerator = idGenerator;
  }

  async verifyAvailableThread(threadId) {
    const result = await this._pool.query({
      text: 'SELECT 1 FROM threads WHERE id = $1',
      values: [threadId],
    });

    if (!result.rowCount) {
      throw new InvariantError('Thread not found');
    }
    return true;
  }

  async addThread(threadPayload) {
    const { title, body, owner } = threadPayload;
    const id = `thread-${this._idGenerator()}`;
    const date = threadPayload.date ?? new Date().toISOString();

    const query = {
      text: 'INSERT INTO threads (id, title, body, owner, date) VALUES($1, $2, $3, $4, $5) RETURNING id, title, owner',
      values: [id, title, body, owner, date],
    };

    const result = await this._pool.query(query);

    if (!result.rows.length) {
      throw new Error('THREAD_CREATION_FAILED');
    }

    return new AddThreadResponse(result.rows[0]);
  }

  async getThreadByUserId(userId) {
    const query = {
      text: 'SELECT * FROM threads WHERE owner = $1',
      values: [userId],
    };

    const result = await this._pool.query(query);

    if (!result.rowCount) {
      throw new InvariantError('thread tidak ditemukan');
    }

    return result.rows[0];
  }

  async checkThreadExists(threadId) {
    const query = {
      text: 'SELECT * FROM threads WHERE id = $1',
      values: [threadId],
    };

    const result = await this._pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('thread tidak ditemukan');
    }

    return true;
  }

  // src/Infrastructures/repository/ThreadRepositoryPostgres.js
async getThreadById(id) {
  const query = {
    text: `SELECT threads.id, title, body, date, users.username
           FROM threads
           JOIN users ON users.id = threads.owner
           WHERE threads.id = $1`,
    values: [id],
  };

  const result = await this._pool.query(query);

  if (!result.rowCount) {
    throw new NotFoundError('Thread tidak ditemukan');
  }

  const thread = result.rows[0];

  return {
    id: thread.id,
    title: thread.title,
    body: thread.body,
    date: new Date(thread.date).toISOString(), // 🔑 normalisasi ke UTC ISO string
    username: thread.username,
    comments: [],
  };
}

}

module.exports = ThreadRepositoryPostgres;
