import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

const AdminPage = ({ onLogout }) => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/api/admin/users`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.status === 401 || res.status === 403) return onLogout();
    setUsers(await res.json());
  };

  useEffect(() => { fetchUsers(); }, []);

  const deleteUser = async (id) => {
    if (!confirm('Xóa user này?')) return;
    const token = localStorage.getItem('token');
    await fetch(`${API_URL}/api/admin/users/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchUsers();
  };

  const resetPass = async (id, name) => {
    if (!confirm(`Reset mật khẩu cho ${name} về 123456?`)) return;
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/api/admin/users/${id}/reset-password`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await res.json();
    if (result.success) alert(result.message);
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8 font-outfit text-white">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Quản trị Hệ thống</h1>
          <button onClick={onLogout} className="px-5 py-2 bg-slate-800 rounded-lg hover:bg-red-500/20 text-slate-300 transition-all">Đăng xuất</button>
        </div>
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="p-5">Người dùng</th>
                <th className="p-5">Vai trò</th>
                <th className="p-5">Email</th>
                <th className="p-5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-slate-800/30 transition-all">
                  <td className="p-5 font-medium">{u.username}</td>
                  <td className="p-5">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${u.role === 'admin' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'}`}>
                      {u.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-5 text-slate-400">{u.email}</td>
                  <td className="p-5 text-right space-x-3">
                    {u.role !== 'admin' && (
                      <>
                        <button onClick={() => resetPass(u.id, u.username)} className="text-blue-400 hover:text-blue-300 text-sm font-bold">Reset</button>
                        <button onClick={() => deleteUser(u.id)} className="text-red-500 hover:text-red-400 text-sm font-bold">Xóa</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
