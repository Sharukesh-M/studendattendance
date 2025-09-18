const db = require('../config/database');

const User = {
  create: async (email, passwordHash, role) => {
    const query = `
      INSERT INTO users (email, password_hash, role)
      VALUES ($1, $2, $3)
      RETURNING id, email, role;
    `;
    const values = [email, passwordHash, role];
    const { rows } = await db.query(query, values);
    return rows[0];
  }
};

module.exports = User;