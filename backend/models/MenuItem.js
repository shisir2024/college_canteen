const { pool } = require('../config/db');

function mapItem(row) {
  if (!row) return null;
  return {
    _id:          row.id,
    name:         row.name,
    price:        parseFloat(row.price),
    category:     row.category,
    availability: row.availability,
    description:  row.description,
    rating:       parseFloat(row.rating),
    reviews:      parseInt(row.reviews),
    image:        row.image,
    createdAt:    row.created_at,
  };
}

class MenuItem {
  static async find() {
    const { rows } = await pool.query('SELECT * FROM menu_items ORDER BY category, name');
    return rows.map(mapItem);
  }

  static async findById(id) {
    const { rows } = await pool.query(
      'SELECT * FROM menu_items WHERE id=$1 LIMIT 1', [id]
    );
    return mapItem(rows[0]);
  }

  static async create({ name, price, category, availability = true, description = '', image = '' }) {
    const { rows } = await pool.query(
      `INSERT INTO menu_items (name, price, category, availability, description, image)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name, price, category, availability, description, image]
    );
    return mapItem(rows[0]);
  }

  static async findByIdAndUpdate(id, update) {
    // Build a dynamic SET clause from the update object
    const fields = [];
    const values = [];
    let idx = 1;

    const colMap = {
      name: 'name', price: 'price', category: 'category',
      availability: 'availability', description: 'description',
      image: 'image', rating: 'rating', reviews: 'reviews',
    };

    for (const [key, val] of Object.entries(update)) {
      const col = colMap[key];
      if (col) { fields.push(`${col}=$${idx++}`); values.push(val); }
    }

    if (!fields.length) return MenuItem.findById(id);

    values.push(id);
    const { rows } = await pool.query(
      `UPDATE menu_items SET ${fields.join(', ')} WHERE id=$${idx} RETURNING *`,
      values
    );
    return mapItem(rows[0]);
  }

  static async findByIdAndDelete(id) {
    await pool.query('DELETE FROM menu_items WHERE id=$1', [id]);
  }
}

module.exports = MenuItem;
