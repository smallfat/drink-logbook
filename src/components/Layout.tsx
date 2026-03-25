import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, PlusCircle, Clock, Trophy, Users, User, Settings, LogOut } from "lucide-react";
import { cn } from "../lib/utils";

const navItems = [
  { path: "/", label: "首页", icon: Home },
  { path: "/record", label: "记录", icon: PlusCircle },
  { path: "/history", label: "历史", icon: Clock },
  { path: "/leaderboard", label: "排行榜", icon: Trophy },
  { path: "/social", label: "社交", icon: Users },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen bg-surface-container-lowest border-r border-outline-variant/30 fixed left-0 top-0 p-6 z-50">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-headline font-bold text-xl shadow-sm">
          CJ
        </div>
        <span className="font-headline font-bold text-xl text-on-surface tracking-tight">Curated Journal</span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group font-medium",
                isActive
                  ? "bg-primary-container text-on-primary-container shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-on-surface-variant group-hover:text-primary")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-outline-variant/30 space-y-2">
        <Link
          to="/profile"
          className={cn(
            "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group font-medium",
            location.pathname === "/profile"
              ? "bg-primary-container text-on-primary-container shadow-sm"
              : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          )}
        >
          <User className="w-5 h-5 text-on-surface-variant group-hover:text-primary" />
          个人主页
        </Link>
        <Link
          to="/settings"
          className={cn(
            "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group font-medium",
            location.pathname === "/settings"
              ? "bg-primary-container text-on-primary-container shadow-sm"
              : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          )}
        >
          <Settings className="w-5 h-5 text-on-surface-variant group-hover:text-primary" />
          设置
        </Link>
        <Link to="/login" className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group font-medium text-error hover:bg-error/10">
          <LogOut className="w-5 h-5 text-error" />
          退出登录
        </Link>
      </div>
    </aside>
  );
}

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest/90 backdrop-blur-xl border-t border-outline-variant/30 pb-safe z-50">
      <div className="flex justify-around items-center p-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center p-2 min-w-[64px]"
            >
              <div
                className={cn(
                  "w-14 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                  isActive ? "bg-primary-container" : "bg-transparent"
                )}
              >
                <item.icon
                  className={cn(
                    "w-5 h-5 transition-colors duration-300",
                    isActive ? "text-on-primary-container" : "text-on-surface-variant"
                  )}
                />
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium mt-1 transition-colors duration-300",
                  isActive ? "text-on-surface" : "text-on-surface-variant"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isLogin = location.pathname === '/login';

  if (isLogin) {
    return <div className="min-h-screen bg-background">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-24 md:pb-0 min-h-screen relative">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}

