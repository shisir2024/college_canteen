const { pool } = require('../config/db');

function mapNotification(row) {
  if (!row) return null;
  return {
    _id:       row.id,
    userId:    row.user_id,
    message:   row.message,
    type:      row.type,
    isRead:    row.is_read,
    orderId:   row.order_id,
    createdAt: row.created_at,
  };
}

class Notification {
  static async create({ userId, message, type = 'system', orderId = null }) {
    const { rows } = await pool.query(
      `INSERT INTO notifications (user_id, message, type, order_id)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [userId, message, type, orderId]
    );
    return mapNotification(rows[0]);
  }

  static async find({ userId }) {
    const { rows } = await pool.query(
      `SELECT * FROM notifications
        WHERE user_id=$1
        ORDER BY created_at DESC
        LIMIT 50`,
      [userId]
    );
    return rows.map(mapNotification);
  }

  // Fluent chain stubs — the controller calls .find().sort().limit(), all handled above
  sort()  { return this; }
  limit() { return this; }

  static async findOneAndUpdate({ _id, userId }, update) {
    const fields = [];
    const values = [];
    let idx = 1;

    if (update.isRead !== undefined) { fields.push(`is_read=$${idx++}`); values.push(update.isRead); }

    if (!fields.length) return null;

    values.push(_id);
    const { rows } = await pool.query(
      `UPDATE notifications SET ${fields.join(', ')} WHERE id=$${idx} RETURNING *`,
      values
    );
    return mapNotification(rows[0]);
  }
}

module.exports = Notification;
