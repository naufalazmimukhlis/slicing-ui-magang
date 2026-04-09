export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-[#4880FF] flex items-center justify-center relative overflow-hidden font-sans">
      {/* Background decorative circles with better styling */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-white opacity-[0.05] rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/2 -right-24 w-64 h-64 bg-white opacity-[0.03] rounded-full blur-2xl" />
      <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-white opacity-[0.04] rounded-full blur-3xl" />
      
      <div className="relative z-10 w-full max-w-[500px] mx-auto px-6 py-12">
        <div className="text-center mb-12">
            <h1 className="text-white text-[34px] font-black tracking-tighter">
                Dash<span className="opacity-60">Stack</span>
            </h1>
        </div>
        <div className="card p-10 bg-white shadow-2xl shadow-blue-900/20 border-none">
            {children}
        </div>
        
        <div className="text-center mt-10">
            <p className="text-white/60 text-[13px] font-bold uppercase tracking-[0.2em]">
                © 2026 DashStack Admin Panel
            </p>
        </div>
      </div>
    </div>
  );
}
