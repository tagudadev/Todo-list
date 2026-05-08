const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const SECRET_KEY = process.env.JWT_SECRET || 'fallback-secret';

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const foundUser = await User.findOne({ username });

    if (foundUser && bcrypt.compareSync(password, foundUser.password)) {
      const token = jwt.sign(
        { id: foundUser._id, username: foundUser.username, role: foundUser.role }, 
        SECRET_KEY, 
        { expiresIn: '1h' }
      );
      const { password: _, ...userWithoutPassword } = foundUser._doc;
      return res.json({ success: true, user: userWithoutPassword, token });
    }
    res.status(401).json({ success: false, message: 'Sai tài khoản hoặc mật khẩu' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.register = async (req, res) => {
  try {
    const { username, password, email } = req.body;
    
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Tên đăng nhập đã tồn tại' });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const newUser = new User({
      username,
      password: hashedPassword,
      email: email || `${username}@example.com`,
      role: 'user'
    });

    await newUser.save();
    res.status(201).json({ success: true, message: 'Đăng ký thành công!' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi đăng ký' });
  }
};
