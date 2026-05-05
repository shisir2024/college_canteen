/**
 * run-once setup script — creates the college_canteen database if it doesn't exist.
 * Usage:  node setupDb.js
 * You only need to run this ONCE.
 */

require('dotenv').config();
const { Client } = require('pg');

async function setup() {
  // Connect to the default "postgres" database first (before our DB exists)
  const client = new Client({
    host:     process.env.PG_HOST     || 'localhost',
    port:     parseInt(process.env.PG_PORT || '5432'),
    database: 'postgres',
    user:     process.env.PG_USER     || 'postgres',
    password: process.env.PG_PASSWORD || 'postgres',
  });

  await client.connect();
  console.log('✅ Connected to PostgreSQL (default database)');

  const dbName = process.env.PG_DATABASE || 'college_canteen';

  const { rows } = await client.query(
    `SELECT 1 FROM pg_database WHERE datname=$1`, [dbName]
  );

  if (rows.length > 0) {
    console.log(`ℹ️  Database "${dbName}" already exists — skipping creation.`);
  } else {
    await client.query(`CREATE DATABASE "${dbName}"`);
    console.log(`✅ Database "${dbName}" created successfully!`);
  }

  await client.end();
  console.log('\n🎉 Setup complete! You can now run: npm run dev');
}

setup().catch(err => {
  console.error('❌ Setup failed:', err.message);
  console.error('\n👉 Make sure PostgreSQL is running and your .env credentials are correct.');
  process.exit(1);
});
