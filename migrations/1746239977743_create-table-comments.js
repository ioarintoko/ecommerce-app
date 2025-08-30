exports.shorthands = undefined;

exports.up = pgm => {
  pgm.createTable('comments', {
    id: {
      type: 'VARCHAR(50)',
      primaryKey: true,
    },
    content: {
      type: 'TEXT',
      notNull: true,
    },
    owner: {
      type: 'VARCHAR(50)',
      notNull: true,
      references: '"users"(id)',
      onDelete: 'CASCADE', // Opsional, untuk hapus berantai
    },
    thread_id: {
      type: 'VARCHAR(50)',
      notNull: true,
      references: '"threads"(id)',
      onDelete: 'CASCADE', // Opsional, untuk hapus berantai
    },
    date: {
      type: 'TIMESTAMP',
      notNull: true,
      default: pgm.func('current_timestamp'),
    },
    is_delete: {
      type: 'BOOLEAN',
      notNull: true,
    },
  });
};

exports.down = pgm => {
  pgm.dropTable('comments');
};
