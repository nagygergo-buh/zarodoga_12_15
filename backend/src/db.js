import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'orszagok_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4'
});

export async function getCountries() {
  const [rows] = await pool.query(`
    SELECT
      c.id,
      c.country_name AS name,
      c.population,
      c.mass_territory AS area,
      c.flag_colors AS flagColors,
      r.region_name AS region
    FROM country c
    LEFT JOIN region r ON r.id = c.region_id
    ORDER BY c.id ASC
  `);
  return rows;
}
