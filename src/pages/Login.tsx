import { useNavigate } from "react-router-dom";
import { Coffee } from "lucide-react";

export function Login() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm border border-outline-variant/20 text-center">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-md">
          <Coffee className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-on-surface mb-2">欢迎来到 Curated Journal</h1>
        <p className="text-on-surface-variant font-medium mb-8">登录以继续您的品鉴之旅</p>
        
        <form onSubmit={(e) => { e.preventDefault(); navigate('/'); }} className="space-y-4">
          <input type="email" placeholder="邮箱" className="w-full bg-surface-container border-2 border-outline-variant/30 rounded-xl px-4 py-3 focus:border-primary focus:outline-none" defaultValue="sommelier@example.com" />
          <input type="password" placeholder="密码" className="w-full bg-surface-container border-2 border-outline-variant/30 rounded-xl px-4 py-3 focus:border-primary focus:outline-none" defaultValue="password123" />
          <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors mt-4">登录</button>
        </form>
      </div>
    </div>
  );
}
