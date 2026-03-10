const express = require('express');
const router = express.Router();
const controller = require('../controller/controller');

router.post('/students', controller.createStudent);
module.exports = router;