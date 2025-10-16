const express = require('express');
const router = express.Router();
const { getMe } = require('../controllers/me.controller');

router.get('/me', getMe);

module.exports = router;
