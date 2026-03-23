const express = require('express');
const session = require('express-session');
const cors    = require('cors');

const app = express();

//
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(session({
  secret: 'restaurant-staff-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));


// 
app.use('/api/auth',       require('./routes/auth'));
app.use('/api/staff',      require('./routes/staff'));
app.use('/api/scheduling', require('./routes/scheduling'));
app.use('/api/attendance', require('./routes/attendance'));


//
app.get('/api/test', (req, res) => {
  res.json({ message: '✅ Backend server is running!' });
});


// 
app.listen(3000, '0.0.0.0', () => {
  console.log('✅ Backend running at http://localhost:3000');
});