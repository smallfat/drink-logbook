import { ArrowLeft, UserPlus, Heart, MessageCircle, Check, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export function Notifications() {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'like', user: 'Jane Smith', action: '点赞了你的记录', target: '埃塞俄比亚 耶加雪菲', time: '10 分钟前', icon: Heart, color: 'text-error', bg: 'bg-error/10', read: false },
    { id: 2, type: 'friend', user: 'Taylor Swift', action: '向你发送了好友请求', target: '', time: '2 小时前', icon: UserPlus, color: 'text-primary', bg: 'bg-primary/10', read: false },
    { id: 3, type: 'comment', user: 'Bob Johnson', action: '评论了你的记录', target: '霸王茶姬 伯牙绝弦', time: '昨天', icon: MessageCircle, color: 'text-secondary', bg: 'bg-secondary/10', read: true },
  ]);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const removeNotification = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const toggleRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 bg-surface-container-lowest rounded-full hover:bg-surface-container transition-colors">
            <ArrowLeft className="w-6 h-6 text-on-surface" />
          </Link>
          <h1 className="text-3xl font-extrabold text-on-surface tracking-tight">通知</h1>
        </div>
        {notifications.some(n => !n.read) && (
          <button 
            onClick={markAllAsRead}
            className="flex items-center gap-2 px-4 py-2 bg-surface-container-low hover:bg-surface-container rounded-xl text-sm font-bold text-primary transition-colors"
          >
            <Check className="w-4 h-4" /> 全部标为已读
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-[2rem] p-12 text-center border border-outline-variant/20">
          <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-on-surface-variant/50" />
          </div>
          <h3 className="text-xl font-bold text-on-surface mb-2">全部搞定！</h3>
          <p className="text-on-surface-variant">你没有任何新通知。</p>
        </div>
      ) : (
        <div className="bg-surface-container-lowest rounded-[2rem] shadow-sm border border-outline-variant/20 overflow-hidden">
          <div className="divide-y divide-outline-variant/10">
            {notifications.map((notif) => (
              <div 
                key={notif.id} 
                onClick={() => toggleRead(notif.id)}
                className={`flex items-start gap-4 p-5 hover:bg-surface-container-low transition-colors cursor-pointer relative group ${notif.read ? 'opacity-60' : ''}`}
              >
                {!notif.read && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                )}
                <div className={`p-3 rounded-full ${notif.bg} ${notif.color} flex-shrink-0`}>
                  <notif.icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <p className="text-on-surface font-medium">
                    <span className="font-bold">{notif.user}</span> {notif.action} <span className="font-bold">{notif.target}</span>
                  </p>
                  <p className="text-sm text-on-surface-variant mt-1">{notif.time}</p>
                </div>
                <button 
                  onClick={(e) => removeNotification(notif.id, e)}
                  className="p-2 text-on-surface-variant/50 hover:text-error hover:bg-error/10 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
