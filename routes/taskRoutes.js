const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const validateTask = require('../middlewares/validateTask');
const taskCtrl = require('../controllers/taskController');

router.post('/', auth, validateTask, taskCtrl.createTask);
router.get('/', auth, taskCtrl.getTasks); // protected so users must be logged-in
router.get('/:id', auth, taskCtrl.getTask);
router.put('/:id', auth, validateTask, taskCtrl.updateTask);
router.delete('/:id', auth, taskCtrl.deleteTask);

module.exports = router;
