const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { body, validationResult } = require('express-validator');

// Middleware xử lý lỗi validation
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }
  next();
};

router.post('/login', [
  body('username').notEmpty().withMessage('Tên đăng nhập không được để trống'),
  body('password').notEmpty().withMessage('Mật khẩu không được để trống'),
  validate
], authController.login);

router.post('/register', [
  body('username').isLength({ min: 3 }).withMessage('Tên đăng nhập phải ít nhất 3 ký tự'),
  body('email').isEmail().withMessage('Email không hợp lệ'),
  body('password').isLength({ min: 6 }).withMessage('Mật khẩu phải từ 6 ký tự trở lên'),
  validate
], authController.register);

module.exports = router;
