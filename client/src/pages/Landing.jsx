import { Link } from 'react-router-dom';

const LandingPage = () => (
  <div className="min-h-screen bg-slate-950 text-white font-outfit">
    <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
      <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent font-mono">TaskFlow</div>
      <Link to="/login" className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-full font-medium transition-all">Đăng nhập</Link>
    </nav>
    <section className="pt-20 pb-32 px-8 text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>
      <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight mb-8 font-mono leading-tight">
        Quản lý công việc <br /> 
        <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Thông minh & Chuyên nghiệp</span>
      </h1>
      <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">Hệ thống Full-stack hoàn chỉnh đã được tổ chức lại gọn gàng.</p>
      <Link to="/login" className="px-10 py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold text-lg shadow-2xl transition-all active:scale-95">Bắt đầu ngay</Link>
    </section>
  </div>
);

export default LandingPage;
