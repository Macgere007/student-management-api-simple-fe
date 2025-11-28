const express = require('express');
const router = express.Router();

// Your controller file must be EXACTLY named studentController.js
const controller = require('../controllers/studentController');

// GET /api/students
router.get('/', controller.getAllStudents);

// GET /api/students/:id
router.get('/:id', controller.getStudentById);

// POST /api/students
router.post('/', controller.createStudent);

// PUT /api/students/:id
router.put('/:id', controller.updateStudent);

// DELETE /api/students/:id
router.delete('/:id', controller.deleteStudent);

module.exports = router;
