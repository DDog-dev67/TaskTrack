
const express = require('express');
const router = express.Router();

const assignmentController = require('../controllers/assignmentController');
const requireAuth = require('../middleware/authMiddleware');

// Public route: Display all assignments
router.get('/', assignmentController.getAllAssignments);

// Protected routes: Create assignments
router.get('/new', requireAuth, assignmentController.showCreateForm);
router.post('/', requireAuth, assignmentController.createAssignment);

// Protected routes: Update assignments
router.get('/:id/edit', requireAuth, assignmentController.showEditForm);
router.put('/:id', requireAuth, assignmentController.updateAssignment);

// Protected routes: Delete assignments
router.get('/:id/delete', requireAuth, assignmentController.showDeleteConfirmation);
router.delete('/:id', requireAuth, assignmentController.deleteAssignment);

module.exports = router;
