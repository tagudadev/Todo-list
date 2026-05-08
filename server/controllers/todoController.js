const Todo = require('../models/Todo');

exports.getTodos = async (req, res) => {
  try {
    // Chỉ lấy công việc của người dùng đang đăng nhập
    const todos = await Todo.find({ userId: req.user.id });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi lấy danh sách todo' });
  }
};

exports.addTodo = async (req, res) => {
  try {
    const { text, deadline, priority } = req.body;
    const newTodo = new Todo({
      userId: req.user.id,
      text,
      deadline,
      priority,
      completed: false
    });
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi thêm todo' });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findOneAndUpdate(
      { _id: id, userId: req.user.id }, 
      req.body, 
      { new: true }
    );
    if (!todo) return res.status(404).json({ message: 'Không tìm thấy todo' });
    res.json({ success: true, todo });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi cập nhật' });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Todo.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!result) return res.status(404).json({ message: 'Không tìm thấy todo' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi xóa' });
  }
};
