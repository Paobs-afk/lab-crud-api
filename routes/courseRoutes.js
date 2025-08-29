const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/courseController');

// CRUD endpoints for courses
router.get('/courses', ctrl.getCourses);          // GET all
router.get('/courses/:id', ctrl.getCourseById);    // GET by ID
router.post('/courses', ctrl.createCourse);       // POST create
router.put('/courses/:id', ctrl.updateCourse);     // PUT update
router.delete('/courses/:id', ctrl.deleteCourse);  // DELETE


module.exports = router;