const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');

// Helper: map snake_case DB row → camelCase object
function mapUser(row) {
  if (!row) return null;
  return {
    _id:       row.id,
    name:      row.name,
    email:     row.email,
    password:  row.password,
    role:      row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

class User {
  constructor(row) {
    Object.assign(this, mapUser(row));
  }

  async comparePassword(password) {
    return bcrypt.compare(password, this.password);
  }

  async save() {
    const hashed = this.password && !this.password.startsWith('$2')
      ? await bcrypt.hash(this.password, 10)
      : this.password;

    const { rows } = await pool.query(
      `UPDATE users
         SET name=$1, password=$2, updated_at=NOW()
       WHERE id=$3
       RETURNING *`,
      [this.name, hashed, this._id]
    );
    Object.assign(this, mapUser(rows[0]));
    return this;
  }

  toJSON() {
    const { password, ...rest } = this;
    return rest;
  }

  // ── Static methods ──────────────────────────────────────────────────────────

  static async findOne({ email }) {
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE email=$1 LIMIT 1', [email]
    );
    return rows[0] ? new User(rows[0]) : null;
  }

  static async findById(id) {
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE id=$1 LIMIT 1', [id]
    );
    return rows[0] ? new User(rows[0]) : null;
  }

  static async find() {
    const { rows } = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
    return rows.map(r => {
      const { password, ...rest } = mapUser(r);
      return rest;
    });
  }

  static async findByIdAndDelete(id) {
    await pool.query('DELETE FROM users WHERE id=$1', [id]);
  }

  static async create({ name, email, password, role = 'student' }) {
    const hashed = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, email, hashed, role]
    );
    return new User(rows[0]);
  }
}

module.exports = User;
