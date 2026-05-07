const express = require('express');
const custom1 = require('../controller/custom.controller');
const router = express.Router();

router.get('/custom1', custom1);

module.exports = router;