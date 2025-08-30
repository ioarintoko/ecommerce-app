const pool = require('../src/Infrastructures/database/postgres/pool');

const CommentsTableTestHelper = {
  /**
   * Add a comment directly to the database (bypassing validations)
   * @param {Object} param0
   */
  async addComment({ id, threadId, owner, content, is_delete }) {
    const query = {
      text: 'INSERT INTO comments (id, thread_id, owner, content, is_delete) VALUES ($1, $2, $3, $4, $5)',
      values: [id, threadId, owner, content, is_delete],
    };
    await pool.query(query);
  },
  

  /**
   * Find comment by ID
   * @param {string} id 
   * @returns {Promise<Array>}
   */
  async findCommentById(id) {
    const query = {
      text: 'SELECT * FROM comments WHERE id = $1',
      values: [id],
    };
  
    const result = await pool.query(query);
    return result.rows[0]; // Return the first (and ideally only) row
  },  

  /**
   * Delete all records in the comments table
   */
  async cleanTable() {
    await pool.query('DELETE FROM comments');
  },
};

module.exports = CommentsTableTestHelper;
