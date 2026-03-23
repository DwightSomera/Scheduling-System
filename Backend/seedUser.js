const bcrypt = require('bcryptjs');
const db     = require('./database/db');

// Create a hashed password
const hashedPassword = bcrypt.hashSync('admin123', 10);

// Insert test users
const insertUser = db.prepare(`
  INSERT OR IGNORE INTO users (username, password_hash, role)
  VALUES (?, ?, ?)
`);

insertUser.run('manager1',  hashedPassword, 'manager');
insertUser.run('admin1',    hashedPassword, 'administrator');
insertUser.run('staff1',    hashedPassword, 'staff');

console.log('✅ Test users created!');
console.log('   Username: manager1  | Password: admin123 | Role: manager');
console.log('   Username: admin1    | Password: admin123 | Role: administrator');
console.log('   Username: staff1    | Password: admin123 | Role: staff'); 