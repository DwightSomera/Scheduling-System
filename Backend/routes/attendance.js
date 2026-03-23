const express = require('express');
const router  = express.Router();
const db      = require('../database/db');

router.get('/', (req, res) => {
  res.json({ message: 'Attendance route works!' });
});

module.exports = router;