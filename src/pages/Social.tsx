import { useState } from "react";
import { Search, UserPlus, Users, MessageCircle, ChevronRight, Check, X, Compass, Flame } from "lucide-react";
import { cn } from "../lib/utils";

const initialFriendRequests = [
  { id: 1, name: "Taylor Swift", handle: "@tswift", avatar: "https://i.pravatar.cc/150?u=ts" },
  { id: 2, name: "John Doe", handle: "@jdoe", avatar: "https://i.pravatar.cc/150?u=jd" },
];

const friends = [
  { id: 3, name: "Jane Smith", handle: "@janes", avatar: "https://i.pravatar.cc/150?u=js", status: "online" },
  { id: 4, name: "Bob Johnson", handle: "@bobj", avatar: "https://i.pravatar.cc/150?u=bj", status: "offline" },
  { id: 5, name: "Alice Williams", handle: "@alicew", avatar: "https://i.pravatar.cc/150?u=aw", status: "online" },
];

const initialCircles = [
  { id: 1, name: "手冲爱好者", members: 1240, image: "https://picsum.photos/seed/pourover/200/200", joined: false },
  { id: 2, name: "自然酒爱好者", members: 850, image: "https://picsum.photos/seed/wine/200/200", joined: false },
  { id: 3, name: "抹茶大师", members: 3200, image: "https://picsum.photos/seed/matcha/200/200", joined: false },
];

export function Social() {
  const [activeTab, setActiveTab] = useState("朋友");
  const [friendRequests, setFriendRequests] = useState(initialFriendRequests);
  const [circles, setCircles] = useState(initialCircles);
  const [challengeJoined, setChallengeJoined] = useState(false);
  const [suggestedFriends, setSuggestedFriends] = useState([1, 2]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRequest = (id: number) => {
    setFriendRequests(friendRequests.filter(req => req.id !== id));
    showToast("请求已处理");
  };

  const toggleCircle = (id: number) => {
    setCircles(circles.map(c => c.id === id ? { ...c, joined: !c.joined, members: c.joined ? c.members - 1 : c.members + 1 } : c));
    const circle = circles.find(c => c.id === id);
    if (circle) {
      showToast(circle.joined ? `已退出 ${circle.name}` : `已加入 ${circle.name}`);
    }
  };

  const handleAddSuggested = (id: number) => {
    setSuggestedFriends(suggestedFriends.filter(fId => fId !== id));
    showToast("已发送好友请求");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500 pb-24 md:pb-8 relative">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-on-surface mb-2 tracking-tight">社交中心</h1>
          <p className="text-lg text-on-surface-variant font-medium">与其他爱好者联系</p>
        </div>
        
        <div className="w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="寻找朋友或圈子..." 
              className="w-full bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl pl-12 pr-4 py-3 font-medium text-on-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-outline-variant/30 mb-8">
        {["朋友", "圈子"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-8 py-4 font-bold text-lg transition-all duration-200 border-b-4 relative -mb-[2px]",
              activeTab === tab
                ? "text-primary border-primary"
                : "text-on-surface-variant border-transparent hover:text-on-surface hover:border-outline-variant/50"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "朋友" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content - Friends List */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Friend Requests */}
            {friendRequests.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-primary" />
                  好友请求 ({friendRequests.length})
                </h2>
                <div className="space-y-3">
                  {friendRequests.map((req) => (
                    <div key={req.id} className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/20 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img src={req.avatar} alt={req.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                        <div>
                          <p className="font-bold text-on-surface">{req.name}</p>
                          <p className="text-sm text-on-surface-variant">{req.handle}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleRequest(req.id)} className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors shadow-sm">
                          <Check className="w-5 h-5" />
                        </button>
                        <button onClick={() => handleRequest(req.id)} className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center hover:bg-surface-container-high transition-colors">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* All Friends */}
            <section>
              <h2 className="text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-on-surface-variant" />
                所有朋友
              </h2>
              <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/20 overflow-hidden">
                <div className="divide-y divide-outline-variant/10">
                  {friends.map((friend) => (
                    <div key={friend.id} className="flex items-center p-4 hover:bg-surface-container-low transition-colors cursor-pointer group">
                      <div className="relative mr-4">
                        <img src={friend.avatar} alt={friend.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                        <div className={cn(
                          "absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-surface-container-lowest",
                          friend.status === "online" ? "bg-primary" : "bg-outline-variant"
                        )}></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-on-surface truncate group-hover:text-primary transition-colors">{friend.name}</p>
                        <p className="text-sm text-on-surface-variant truncate">{friend.handle}</p>
                      </div>
                      <button onClick={() => showToast("消息功能开发中")} className="p-2 text-on-surface-variant hover:bg-primary-container hover:text-primary rounded-full transition-colors">
                        <MessageCircle className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar - Promos/Suggestions */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-tertiary-container to-tertiary-fixed rounded-3xl p-6 shadow-sm border border-tertiary-container text-on-tertiary-container relative overflow-hidden">
              <div className="absolute -right-4 -top-4">
                <Flame className="w-24 h-24 text-tertiary opacity-10" />
              </div>
              <h3 className="font-bold text-xl mb-2 relative z-10">周末挑战</h3>
              <p className="text-sm mb-4 font-medium relative z-10">本周末记录 3 种不同的烘焙，即可获得“探索者”徽章。</p>
              <button 
                onClick={() => setChallengeJoined(!challengeJoined)}
                className={cn(
                  "w-full py-3 rounded-xl font-bold transition-colors shadow-sm relative z-10",
                  challengeJoined ? "bg-tertiary-fixed-dim text-on-tertiary-fixed" : "bg-tertiary text-white hover:bg-tertiary/90"
                )}
              >
                {challengeJoined ? "已参加" : "参加挑战"}
              </button>
            </div>

            {suggestedFriends.length > 0 && (
              <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20">
                <h3 className="font-bold text-lg text-on-surface mb-4">推荐好友</h3>
                <div className="space-y-4">
                  {suggestedFriends.map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <img src={`https://i.pravatar.cc/150?u=sug${i}`} alt="Suggested" className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-on-surface truncate">咖啡爱好者 {i}</p>
                        <p className="text-xs text-on-surface-variant truncate">2 个共同好友</p>
                      </div>
                      <button onClick={() => handleAddSuggested(i)} className="p-1.5 rounded-full bg-primary-container text-primary hover:bg-primary hover:text-white transition-colors">
                        <UserPlus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {activeTab === "圈子" && (
        <div className="space-y-8">
          <section>
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-bold text-on-surface tracking-tight flex items-center gap-2">
                <Compass className="w-6 h-6 text-primary" />
                探索圈子
              </h2>
              <button onClick={() => showToast("更多圈子即将推出")} className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center gap-1">
                查看全部 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {circles.map((circle) => (
                <div key={circle.id} className="bg-surface-container-lowest rounded-[2rem] shadow-sm border border-outline-variant/20 overflow-hidden group hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col">
                  <div className="h-32 overflow-hidden relative">
                    <img src={circle.image} alt={circle.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-bold text-xl text-on-surface mb-1 group-hover:text-primary transition-colors">{circle.name}</h3>
                    <p className="text-sm text-on-surface-variant font-medium mb-4">{circle.members.toLocaleString()} 成员</p>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleCircle(circle.id); }}
                      className={cn(
                        "mt-auto w-full py-2.5 rounded-xl font-bold transition-colors border",
                        circle.joined 
                          ? "bg-primary-container text-on-primary-container border-primary-container"
                          : "bg-surface-container hover:bg-primary-container hover:text-primary text-on-surface-variant border-outline-variant/30"
                      )}
                    >
                      {circle.joined ? "已加入" : "加入圈子"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="bg-surface-container-highest text-on-surface px-6 py-3 rounded-2xl shadow-lg border border-outline-variant/20 flex items-center gap-3 font-bold whitespace-nowrap">
            <Check className="w-5 h-5 text-primary" />
            {toastMessage}
          </div>
        </div>
      )}

    </div>
  );
}
