import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

const DashboardPage = ({ user, onLogout }) => {
  const [todos, setTodos] = useState([]);
  const [formData, setFormData] = useState({ text: '', deadline: '', priority: 'Medium' });

  const fetchTodos = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/api/todos`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.status === 401 || res.status === 403) return onLogout();
    setTodos(await res.json());
  };

  useEffect(() => { fetchTodos(); }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!formData.text.trim()) {
      alert('Vui lòng nhập nội dung công việc!');
      return;
    }
    const token = localStorage.getItem('token');
    await fetch(`${API_URL}/api/todos`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    setFormData({ text: '', deadline: '', priority: 'Medium' });
    fetchTodos();
  };

  const toggleComplete = async (id, currentStatus) => {
    const token = localStorage.getItem('token');
    await fetch(`${API_URL}/api/todos/${id}`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !currentStatus })
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    const token = localStorage.getItem('token');
    await fetch(`${API_URL}/api/todos/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchTodos();
  };

  const getPriorityColor = (p) => {
    if (p === 'High') return 'bg-red-500/10 text-red-500 border-red-500/20';
    if (p === 'Medium') return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    return 'bg-green-500/10 text-green-500 border-green-500/20';
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8 font-outfit text-white">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent font-mono">TaskFlow</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">Chào, <span className="text-white font-bold">{user?.username}</span></span>
            <button onClick={onLogout} className="px-4 py-2 bg-slate-800 rounded-xl hover:bg-red-500/20 text-slate-300 transition-all text-sm">Đăng xuất</button>
          </div>
        </div>

        {/* Form thêm Todo mới */}
        <form onSubmit={addTodo} className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-2xl mb-10 space-y-4">
          <input type="text" className="w-full p-4 bg-slate-800 border border-slate-700 rounded-2xl text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Bạn cần làm gì hôm nay?" value={formData.text} onChange={e => setFormData({...formData, text: e.target.value})} />
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs text-slate-500 mb-2 uppercase tracking-widest font-bold">Hạn chót</label>
              <input type="date" className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} />
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs text-slate-500 mb-2 uppercase tracking-widest font-bold">Ưu tiên</label>
              <select className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
                <option value="High">Gấp (High)</option>
                <option value="Medium">Bình thường (Medium)</option>
                <option value="Low">Thấp (Low)</option>
              </select>
            </div>
            <div className="flex items-end">
              <button type="submit" className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all h-[50px] shadow-lg shadow-blue-600/20">Thêm</button>
            </div>
          </div>
        </form>

        {/* Danh sách Todo */}
        <div className="space-y-4">
          {todos.map(t => (
            <div key={t.id} className={`group p-5 bg-slate-900 border ${t.completed ? 'border-slate-800 opacity-60' : 'border-slate-800'} rounded-2xl flex items-center gap-4 hover:border-slate-700 transition-all shadow-lg`}>
              <button onClick={() => toggleComplete(t.id, t.completed)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${t.completed ? 'bg-green-500 border-green-500' : 'border-slate-600 hover:border-blue-500'}`}>
                {t.completed && <span className="text-white text-xs">✓</span>}
              </button>
              
              <div className="flex-1">
                <h3 className={`font-medium ${t.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>{t.text}</h3>
                <div className="flex gap-3 mt-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getPriorityColor(t.priority)}`}>
                    {t.priority}
                  </span>
                  {t.deadline && (
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                       🕒 {t.deadline}
                    </span>
                  )}
                </div>
              </div>

              <button onClick={() => deleteTodo(t.id)} className="text-slate-600 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}

          {todos.length === 0 && (
            <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
              <p className="text-slate-500">Chưa có công việc nào. Hãy bắt đầu một ngày mới năng suất!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
