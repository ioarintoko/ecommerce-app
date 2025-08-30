// __tests__/CommentRepositoryPostgres.test.js
const { Pool } = require('pg'); // gunakan concrete pool
const CommentRepositoryPostgres = require('../../repository/CommentRepositoryPostgres');
const AddedCommentResponse = require('../../../Domains/comments/entities/AddedCommentResponse');
const NotFoundError = require('../../../Commons/exceptions/NotFoundError');
const AuthorizationError = require('../../../Commons/exceptions/AuthorizationError');

describe('CommentRepositoryPostgres Integration Test', () => {
  let pool;
  let idGeneratorMock;
  let commentRepo;

  beforeAll(() => {
    // konfigurasi pool untuk testing database
    pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'testdb',
      password: 'password',
      port: 5432,
    });

    idGeneratorMock = () => '123'; // tetap gunakan id generator mock
    commentRepo = new CommentRepositoryPostgres(pool, idGeneratorMock);
  });

  afterAll(async () => {
    await pool.end();
  });

  describe('addComment', () => {
    it('should add comment and return AddedCommentResponse', async () => {
      const newComment = { content: 'Hello', threadId: 'thread-1', owner: 'user-1' };
      
      const result = await commentRepo.addComment(newComment);

      expect(result).toBeInstanceOf(AddedCommentResponse);
      // assert seluruh property
      expect(result).toEqual(expect.objectContaining({
        id: expect.any(String),
        content: 'Hello',
        owner: 'user-1',
      }));
    });

    it('should throw error when insertion fails', async () => {
      // jika threadId tidak ada atau constraint gagal
      await expect(commentRepo.addComment({ content: 'Hi', threadId: 'non-existent', owner: 'user-1' }))
        .rejects
        .toThrow('COMMENT_CREATION_FAILED');
    });
  });

  describe('deleteComment', () => {
    it('should execute update query to mark comment as deleted', async () => {
      const commentId = 'comment-to-delete';
      await commentRepo.deleteComment(commentId);
      
      // verifikasi dengan query langsung ke DB
      const res = await pool.query('SELECT is_delete FROM comments WHERE id=$1', [commentId]);
      expect(res.rows[0].is_delete).toBe(true);
    });
  });

  describe('verifyCommentOwner', () => {
    it('should not throw error if owner matches', async () => {
      await expect(commentRepo.verifyCommentOwner('comment-123', 'user-1')).resolves.not.toThrow();
    });

    it('should throw NotFoundError if comment not found', async () => {
      await expect(commentRepo.verifyCommentOwner('non-existent', 'user-1'))
        .rejects
        .toThrow(NotFoundError);
    });

    it('should throw AuthorizationError if owner does not match', async () => {
      await expect(commentRepo.verifyCommentOwner('comment-123', 'user-2'))
        .rejects
        .toThrow(AuthorizationError);
    });
  });

  describe('getCommentsByThreadId', () => {
    it('should return list of comments', async () => {
      const result = await commentRepo.getCommentsByThreadId('thread-1');
      expect(Array.isArray(result)).toBe(true);
      result.forEach(comment => {
        expect(comment).toEqual(expect.objectContaining({
          id: expect.any(String),
          username: expect.any(String),
          date: expect.any(String),
          content: expect.any(String),
          is_delete: expect.any(Boolean),
        }));
      });
    });
  });
});
