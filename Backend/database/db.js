const Database = require('better-sqlite3');
const db = new Database('staff_scheduling.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    user_id       INTEGER PRIMARY KEY AUTOINCREMENT,
    username      VARCHAR NOT NULL UNIQUE,
    password_hash VARCHAR NOT NULL,
    role          VARCHAR NOT NULL CHECK(role IN ('manager','administrator')),
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS departments (
    department_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    department_name VARCHAR NOT NULL,
    description     TEXT
  );

  CREATE TABLE IF NOT EXISTS employees (
    employee_id    INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id        INTEGER REFERENCES users(user_id),
    department_id  INTEGER REFERENCES departments(department_id),
    first_name     VARCHAR NOT NULL,
    last_name      VARCHAR NOT NULL,
    position       VARCHAR,
    contact_number VARCHAR,
    email          VARCHAR,
    status         VARCHAR DEFAULT 'active',
    hire_date      DATE
  );

  CREATE TABLE IF NOT EXISTS shifts (
    shift_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    shift_name VARCHAR NOT NULL UNIQUE,
    start_time TIME NOT NULL,
    end_time   TIME NOT NULL
  );

  CREATE TABLE IF NOT EXISTS schedules (
    schedule_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id   INTEGER REFERENCES employees(employee_id),
    shift_id      INTEGER REFERENCES shifts(shift_id),
    assigned_by   INTEGER REFERENCES users(user_id),
    schedule_date DATE NOT NULL,
    status        VARCHAR DEFAULT 'pending'
  );

  CREATE TABLE IF NOT EXISTS attendance (
    attendance_id      INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id        INTEGER REFERENCES employees(employee_id),
    schedule_id        INTEGER REFERENCES schedules(schedule_id),
    time_in            DATETIME,
    time_out           DATETIME,
    punctuality_status VARCHAR,
    remarks            TEXT
  );
`);

console.log('All 6 tables created successfully!');
module.exports = db;