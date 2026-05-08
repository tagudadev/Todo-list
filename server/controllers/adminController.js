const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, '-password'); // Lấy tất cả trừ password
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi lấy danh sách user' });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ success: true, message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi xóa user' });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const salt = bcrypt.genSaltSync(10);
    const defaultSHA256 = "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92";
    const hashedPassword = bcrypt.hashSync(defaultSHA256, salt);

    await User.findByIdAndUpdate(id, { password: hashedPassword });
    res.json({ success: true, message: 'Mật khẩu đã được reset về 123456' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi reset mật khẩu' });
  }
};
