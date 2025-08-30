// src/Infrastructures/repository/_test/ThreadRepositoryPostgres.test.js

const ThreadRepositoryPostgres = require('../ThreadRepositoryPostgres');
const InvariantError = require('../../../Commons/exceptions/InvariantError');
const NotFoundError = require('../../../Commons/exceptions/NotFoundError');
const AddThreadResponse = require('../../../Domains/threads/entities/AddThreadResponse');
const pool = require('../../database/postgres/pool');

const UsersTableTestHelper = require('../../../../tests/UsersTableTestHelper');
const ThreadsTableTestHelper = require('../../../../tests/ThreadsTableTestHelper');

describe('ThreadRepositoryPostgres', () => {
  afterEach(async () => {
    await ThreadsTableTestHelper.cleanTable();
    await UsersTableTestHelper.cleanTable();
  });

  afterAll(async () => {
    await pool.end();
  });

  describe('verifyAvailableThread function', () => {
    it('should throw InvariantError when thread not found', async () => {
      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, {});
      await expect(threadRepositoryPostgres.verifyAvailableThread('thread-xxx'))
        .rejects.toThrow(InvariantError);
    });

    it('should return true when thread is available', async () => {
      await UsersTableTestHelper.addUser({ id: 'user-123' });
      await ThreadsTableTestHelper.addThread({
        id: 'thread-123',
        owner: 'user-123',
      });

      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, {});
      const result = await threadRepositoryPostgres.verifyAvailableThread('thread-123');

      expect(result).toEqual(true);
    });
  });

  describe('addThread function', () => {
    it('should persist new thread and return AddThreadResponse correctly', async () => {
      await UsersTableTestHelper.addUser({ id: 'user-123', username: 'dicoding' });
      const fakeIdGenerator = () => '123';
      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, fakeIdGenerator);

      const payload = {
        title: 'thread title',
        body: 'thread body',
        owner: 'user-123',
      };

      const addThreadResponse = await threadRepositoryPostgres.addThread(payload);

      const thread = await ThreadsTableTestHelper.findThreadById('thread-123');
      expect(thread).toBeDefined();
      expect(addThreadResponse).toStrictEqual(new AddThreadResponse({
        id: 'thread-123',
        title: payload.title,
        owner: payload.owner,
      }));
    });
  });

  describe('getThreadByUserId function', () => {
    it('should throw InvariantError when thread not found for given userId', async () => {
      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, {});
      await expect(threadRepositoryPostgres.getThreadByUserId('user-xxx'))
        .rejects.toThrow(InvariantError);
    });

    it('should return thread when exists for given userId', async () => {
      await UsersTableTestHelper.addUser({ id: 'user-123', username: 'dicoding' });
      await ThreadsTableTestHelper.addThread({
        id: 'thread-123',
        title: 'title',
        body: 'body',
        owner: 'user-123',
        date: '2023-01-01T00:00:00.000Z',
      });

      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, {});
      const thread = await threadRepositoryPostgres.getThreadByUserId('user-123');

      // assert seluruh property thread
      expect(thread).toEqual(expect.objectContaining({
        id: 'thread-123',
        title: 'title',
        body: 'body',
        owner: 'user-123',
        date: expect.any(String),   // bisa dibandingkan lebih tepat jika ingin match exact UTC
        username: 'dicoding',
        comments: expect.any(Array),
      }));
    });
  });

  describe('checkThreadExists function', () => {
    it('should throw NotFoundError when thread does not exist', async () => {
      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, {});
      await expect(threadRepositoryPostgres.checkThreadExists('thread-xxx'))
        .rejects.toThrow(NotFoundError);
    });

    it('should return true when thread exists', async () => {
      await UsersTableTestHelper.addUser({ id: 'user-123' });
      await ThreadsTableTestHelper.addThread({
        id: 'thread-123',
        owner: 'user-123',
      });

      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, {});
      const result = await threadRepositoryPostgres.checkThreadExists('thread-123');

      expect(result).toEqual(true);
    });
  });

  describe('getThreadById function', () => {
    it('should throw NotFoundError when thread not found', async () => {
      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, {});
      await expect(threadRepositoryPostgres.getThreadById('thread-xxx'))
        .rejects.toThrow(NotFoundError);
    });

    it('should return thread with correct detail', async () => {
      await UsersTableTestHelper.addUser({ id: 'user-123', username: 'dicoding' });
      await ThreadsTableTestHelper.addThread({
        id: 'thread-123',
        title: 'title',
        body: 'body',
        owner: 'user-123',
        date: '2023-01-01T00:00:00.000Z',
      });

      const threadRepositoryPostgres = new ThreadRepositoryPostgres(pool, {});
      const thread = await threadRepositoryPostgres.getThreadById('thread-123');

      // assert seluruh property
      expect(thread).toEqual(expect.objectContaining({
        id: 'thread-123',
        title: 'title',
        body: 'body',
        date: expect.any(String),
        username: 'dicoding',
        comments: expect.any(Array),
      }));
    });
  });
});
