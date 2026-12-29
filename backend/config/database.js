const mysql = require('mysql2');
require('dotenv').config({ quiet: true });

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // DECIMAL sonst als String, Summen wurden zu verketteten Zeichenketten.
  decimalNumbers: true,
  // Ohne TLS im Compose-Netz scheitert sonst die erste Anmeldung nach jedem MySQL-Neustart.
  allowPublicKeyRetrieval: true
});

module.exports = pool.promise();