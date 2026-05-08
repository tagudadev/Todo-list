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

const LoginPage = ({ onLoginSuccess }) => {
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const hashedPassword = await hashOnClient(loginData.password);
      const res = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginData.username, password: hashedPassword }),
      });
      const result = await res.json();
      if (result.success) {
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        onLoginSuccess(result.user);
        navigate(result.user.role === 'admin' ? '/admin' : '/dashboard');
      } else {
        setError(result.message);
      }
    } catch (err) { setError('Lỗi kết nối server'); }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950 px-4 font-outfit">
      <div className="w-full max-w-md p-8 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-white mb-8">Đăng nhập</h1>
        <form onSubmit={handleLogin} className="space-y-5">
          <input type="text" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500" placeholder="Username" value={loginData.username} onChange={e => setLoginData({...loginData, username: e.target.value})} />
          <input type="password" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500" placeholder="Password" value={loginData.password} onChange={e => setLoginData({...loginData, password: e.target.value})} />
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all">Vào hệ thống</button>
          
          <p className="text-center text-slate-500 text-sm">
            Chưa có tài khoản? <Link to="/register" className="text-blue-400 hover:underline">Đăng ký ngay</Link>
          </p>
          
          <Link to="/" className="block text-center text-slate-500 text-xs mt-4">Quay lại trang chủ</Link>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
