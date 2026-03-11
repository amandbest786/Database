const express = require('express');
const router = express.Router();
const controller = require('../controller/controller');

router.post('/students', controller.createStudent);
router.put('/students/:id', controller.updateStudent);
router.delete('/students/:id', controller.deleteStudent);

module.exports = router;