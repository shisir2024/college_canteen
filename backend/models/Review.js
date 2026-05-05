const { pool } = require('../config/db');

function mapReview(row) {
  if (!row) return null;
  return {
    _id:       row.id,
    user:      row.user_id,
    menuItem:  row.menu_item_id,
    rating:    parseFloat(row.rating),
    comment:   row.comment,
    createdAt: row.created_at,
  };
}

class Review {
  static async create({ user, menuItem, rating, comment = '' }) {
    try {
      const { rows } = await pool.query(
        `INSERT INTO reviews (user_id, menu_item_id, rating, comment)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [user, menuItem, rating, comment]
      );
      return mapReview(rows[0]);
    } catch (err) {
      // PostgreSQL unique violation → code 23505
      if (err.code === '23505') {
        const e = new Error('Already reviewed'); e.code = 11000; throw e;
      }
      throw err;
    }
  }

  static async find({ menuItem }) {
    const { rows } = await pool.query(
      'SELECT * FROM reviews WHERE menu_item_id=$1 ORDER BY created_at DESC',
      [menuItem]
    );
    return rows.map(mapReview);
  }
}

module.exports = Review;
