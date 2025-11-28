const mysql = require('mysql2');

// Create a connection pool
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',      // Default XAMPP user
  password: '',      // Default XAMPP password is empty
  database: 'student_management'
});

// Convert pool to promise-based to use async/await like Mongoose
const promiseDb = db.promise();

console.log('MySQL Connected');

module.exports = promiseDb;