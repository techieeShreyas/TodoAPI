const express = require('express');
const { homePingController, homeComingPingController } = require('../controller/home.controller');
const router = express.Router();

router.get('/home', homePingController);
router.get('/homeComing', homeComingPingController);

module.exports = router;