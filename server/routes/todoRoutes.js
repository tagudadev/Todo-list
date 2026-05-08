const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');
const { authenticateToken } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

// Middleware xử lý lỗi
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }
  next();
};

router.use(authenticateToken);

router.get('/', todoController.getTodos);

router.post('/', [
  body('text').notEmpty().withMessage('Nội dung công việc không được để trống'),
  validate
], todoController.addTodo);

router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

module.exports = router;
