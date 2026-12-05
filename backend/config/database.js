const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');
// SQLite crea el archivo si todavía no existe.
const db = new DatabaseSync(process.env.DB_PATH || path.join(__dirname, '..', 'inkstudio.db'));
db.exec('PRAGMA foreign_keys = ON');
module.exports = db;
