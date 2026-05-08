const bcrypt = require('bcryptjs');

const salt = bcrypt.genSaltSync(10);
const hash = (pw) => bcrypt.hashSync(pw, salt);

const SHA256_ADMIN = "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92";
const SHA256_USER = "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3";

let users = [
  { id: 1, username: 'admin', password: hash(SHA256_ADMIN), role: 'admin', email: 'admin@taskflow.com', createdAt: '2026-01-01' },
  { id: 2, username: 'thien', password: hash(SHA256_USER), role: 'user', email: 'thien@example.com', createdAt: '2026-05-01' },
  { id: 3, username: 'guest', password: hash(SHA256_USER), role: 'user', email: 'guest@example.com', createdAt: '2026-05-07' },
];

let todos = [
  { id: 1, text: 'Kiến trúc dự án chuẩn MVC đã sẵn sàng', completed: false },
];

module.exports = { 
  users, 
  todos,
  hashPassword: hash 
};
