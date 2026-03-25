import { ArrowLeft, Bell, Lock, User, Palette, Info, ChevronRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export function Settings() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const settingsGroups = [
    {
      title: "账户",
      items: [
        { icon: User, label: "个人资料设置" },
        { icon: Lock, label: "隐私与安全" },
      ]
    },
    {
      title: "偏好设置",
      items: [
        { icon: Bell, label: "通知" },
        { icon: Palette, label: "外观" },
      ]
    },
    {
      title: "其他",
      items: [
        { icon: Info, label: "关于我们" },
      ]
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500 relative">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/profile" className="p-2 bg-surface-container-lowest rounded-full hover:bg-surface-container transition-colors">
          <ArrowLeft className="w-6 h-6 text-on-surface" />
        </Link>
        <h1 className="text-3xl font-extrabold text-on-surface tracking-tight">设置</h1>
      </div>

      <div className="space-y-8">
        {settingsGroups.map((group, idx) => (
          <div key={idx}>
            <h2 className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-3 ml-2">{group.title}</h2>
            <div className="bg-surface-container-lowest rounded-[2rem] shadow-sm border border-outline-variant/20 overflow-hidden">
              <div className="divide-y divide-outline-variant/10">
                {group.items.map((item, i) => (
                  <button 
                    key={i} 
                    onClick={() => showToast(`${item.label} 功能开发中...`)}
                    className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-surface-container rounded-xl text-on-surface-variant">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-on-surface">{item.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-on-surface-variant" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="bg-surface-container-highest text-on-surface px-6 py-3 rounded-2xl shadow-lg border border-outline-variant/20 flex items-center gap-3 font-bold">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
