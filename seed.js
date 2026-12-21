// Run once after importing schema.sql:  npm run seed
require('dotenv').config();
const bcrypt = require('bcryptjs'), db = require('./config/db');
(async () => {
  const users = [
    ['Admin', 'admin@test.com', 'admin123', 'admin', null, null],
    ['Test Student', 'student@test.com', 'student123', 'student', '2500000000', '101']
  ];
  for (const [n, e, p, r, roll, room] of users) {
    await db.query(
      'INSERT IGNORE INTO users (name,email,password_hash,role,roll_no,room_no,hostel_block) VALUES (?,?,?,?,?,?,?)',
      [n, e, await bcrypt.hash(p, 10), r, roll, room, 'A']);
  }
  console.log('Seeded: admin@test.com / admin123 , student@test.com / student123');
  process.exit();
})();
