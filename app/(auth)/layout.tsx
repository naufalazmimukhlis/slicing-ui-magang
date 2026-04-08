export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-[#4880FF] flex items-center justify-center relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="auth-circle w-[500px] h-[500px] -top-40 -left-20" />
      <div className="auth-circle w-[300px] h-[300px] top-20 -right-10" />
      <div className="auth-circle w-[200px] h-[200px] bottom-20 left-40" />
      <div className="auth-circle w-[150px] h-[150px] -bottom-10 right-60" />
      <div className="relative z-10 w-full max-w-[480px] mx-auto px-4">
        {children}
      </div>
    </div>
  );
}
