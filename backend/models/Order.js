const { pool } = require('../config/db');

function mapOrder(row) {
  if (!row) return null;
  return {
    _id:                   row.id,
    userId:                row.user_id,
    items:                 row.items,               // JSONB → already parsed by pg
    totalAmount:           parseFloat(row.total_amount),
    status:                row.status,
    paymentMethod:         row.payment_method,
    paymentStatus:         row.payment_status,
    preparationStartTime:  row.preparation_start_time,
    estimatedTime:         row.estimated_time,
    createdAt:             row.created_at,
    updatedAt:             row.updated_at,
  };
}

class Order {
  constructor(data) {
    Object.assign(this, data);
  }

  async save() {
    const { rows } = await pool.query(
      `UPDATE orders
         SET status=$1, payment_status=$2, preparation_start_time=$3, updated_at=NOW()
       WHERE id=$4 RETURNING *`,
      [this.status, this.paymentStatus, this.preparationStartTime, this._id]
    );
    Object.assign(this, mapOrder(rows[0]));
    return this;
  }

  populate() { return this; }   // kept for API compatibility

  // ── Static methods ──────────────────────────────────────────────────────────

  static async create({ userId, items, totalAmount, paymentMethod = 'cash', paymentStatus = 'pending' }) {
    const { rows } = await pool.query(
      `INSERT INTO orders (user_id, items, total_amount, payment_method, payment_status)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, JSON.stringify(items), totalAmount, paymentMethod, paymentStatus]
    );
    return new Order(mapOrder(rows[0]));
  }

  static async findById(id) {
    const { rows } = await pool.query(
      'SELECT * FROM orders WHERE id=$1 LIMIT 1', [id]
    );
    return rows[0] ? new Order(mapOrder(rows[0])) : null;
  }

  static async find(filter = {}) {
    const conditions = ['1=1'];
    const values = [];
    let idx = 1;

    if (filter.userId) { conditions.push(`user_id=$${idx++}`); values.push(filter.userId); }
    if (filter.status) { conditions.push(`status=$${idx++}`); values.push(filter.status); }

    const { rows } = await pool.query(
      `SELECT * FROM orders WHERE ${conditions.join(' AND ')} ORDER BY created_at DESC`,
      values
    );
    return rows.map(r => new Order(mapOrder(r)));
  }

  static async findByIdAndUpdate(id, update) {
    const fields = [];
    const values = [];
    let idx = 1;

    const colMap = {
      status: 'status',
      paymentStatus: 'payment_status',
      preparationStartTime: 'preparation_start_time',
    };

    for (const [key, val] of Object.entries(update)) {
      const col = colMap[key];
      if (col) { fields.push(`${col}=$${idx++}`); values.push(val); }
    }

    if (!fields.length) return Order.findById(id);

    fields.push(`updated_at=NOW()`);
    values.push(id);
    const { rows } = await pool.query(
      `UPDATE orders SET ${fields.join(', ')} WHERE id=$${idx} RETURNING *`,
      values
    );
    return rows[0] ? new Order(mapOrder(rows[0])) : null;
  }

  static async countDocuments(filter = {}) {
    const all = await Order.find(filter);
    return all.length;
  }

  // Stub — extend with real SQL aggregation if needed for reports
  static async aggregate() { return []; }
}

module.exports = Order;
