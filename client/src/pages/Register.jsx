import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

const hashOnClient = async (password) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

const RegisterPage = () => {
  const [formData, setFormData] = useState({ username: '', password: '', email: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    // Kiểm tra nhanh ở Client
    if (formData.username.length < 3) return setError('Tên đăng nhập phải từ 3 ký tự');
    if (formData.password.length < 6) return setError('Mật khẩu phải từ 6 ký tự');
    if (!formData.email.includes('@')) return setError('Email không hợp lệ');

    try {
      const hashedPassword = await hashOnClient(formData.password);
      const res = await fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, password: hashedPassword }),
      });
      const result = await res.json();
      if (result.success) {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(result.message);
      }
    } catch (err) { setError('Lỗi kết nối server'); }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950 px-4 font-outfit">
      <div className="w-full max-w-md p-8 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-white mb-2">Tạo tài khoản</h1>
        <p className="text-slate-500 text-center mb-8 text-sm">Gia nhập cộng đồng TaskFlow ngay hôm nay</p>
        
        {success ? (
          <div className="text-center py-10">
            <div className="text-green-400 text-5xl mb-4">✓</div>
            <h2 className="text-xl text-white font-bold">Đăng ký thành công!</h2>
            <p className="text-slate-400 mt-2">Đang chuyển hướng đến trang đăng nhập...</p>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="space-y-5">
            <input type="text" required className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500" placeholder="Username" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} />
            <input type="email" required className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            <input type="password" required className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500" placeholder="Password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all">Đăng ký ngay</button>
            <p className="text-center text-slate-500 text-sm">
              Đã có tài khoản? <Link to="/login" className="text-blue-400 hover:underline">Đăng nhập</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default RegisterPage;
