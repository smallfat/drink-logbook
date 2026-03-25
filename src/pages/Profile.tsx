import { Settings, Edit3, MapPin, Calendar, Trophy, Coffee, Star, ChevronRight, Bookmark, Check } from "lucide-react";
import { cn } from "../lib/utils";
import { Link } from "react-router-dom";
import { useState } from "react";

const profileData = {
  name: "CJ Sommelier",
  handle: "@sommelier_cj",
  bio: "一次一杯，探索世界。精品咖啡爱好者，立志成为 Q Grader。",
  location: "加利福尼亚州旧金山",
  joined: "2023年3月",
  avatar: "https://i.pravatar.cc/150?u=you",
  stats: {
    totalCups: 142,
    uniqueRoasters: 38,
    avgRating: 4.6,
    streak: 12
  },
  rank: {
    current: 42,
    title: "品鉴大师",
    progress: 75 // percentage
  }
};

const recentJournal = [
  {
    id: 1,
    name: "巴拿马 瑰夏",
    roaster: "Ninety Plus",
    date: "2 天前",
    rating: 5.0,
    image: "https://picsum.photos/seed/geisha/400/400",
    notes: "绝对令人惊艳。茉莉花、桃子，以及持久的甜味。"
  },
  {
    id: 2,
    name: "肯尼亚 AA",
    roaster: "Heart Roasters",
    date: "1 周前",
    rating: 4.5,
    image: null,
    notes: "明亮、多汁，带有番茄汤般的酸度，非常棒。"
  }
];

const favorites = [
  {
    id: 3,
    name: "哥伦比亚 斯普雷莫",
    roaster: "Blue Bottle",
    date: "1 个月前",
    rating: 4.8,
    image: "https://picsum.photos/seed/coffee2/400/400",
    notes: "经典的巧克力和焦糖风味，非常适合做意式浓缩。"
  }
];

export function Profile() {
  const [activeTab, setActiveTab] = useState<"journal" | "favorites">("journal");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const displayData = activeTab === "journal" ? recentJournal : favorites;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500 pb-24 md:pb-8 relative">
      
      {/* Header Actions */}
      <div className="flex justify-end gap-3 mb-6">
        <button onClick={() => showToast("编辑资料功能开发中")} className="p-3 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl text-on-surface-variant hover:bg-surface-container transition-colors shadow-sm inline-flex">
          <Edit3 className="w-5 h-5" />
        </button>
        <Link to="/settings" className="p-3 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl text-on-surface-variant hover:bg-surface-container transition-colors shadow-sm inline-flex">
          <Settings className="w-5 h-5" />
        </Link>
      </div>

      {/* Profile Info */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
        <div className="relative group">
          <img src={profileData.avatar} alt={profileData.name} className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-surface-container-lowest shadow-xl object-cover" referrerPolicy="no-referrer" />
          <button onClick={() => showToast("更换头像功能开发中")} className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer w-full h-full">
            <Edit3 className="w-8 h-8 text-white" />
          </button>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-on-surface mb-1 tracking-tight">{profileData.name}</h1>
          <p className="text-lg text-primary font-bold mb-4">{profileData.handle}</p>
          <p className="text-on-surface-variant font-medium text-lg max-w-2xl leading-relaxed mb-6">
            {profileData.bio}
          </p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-medium text-on-surface-variant">
            <span className="flex items-center gap-1.5 bg-surface-container px-3 py-1.5 rounded-lg">
              <MapPin className="w-4 h-4" /> {profileData.location}
            </span>
            <span className="flex items-center gap-1.5 bg-surface-container px-3 py-1.5 rounded-lg">
              <Calendar className="w-4 h-4" /> 加入于 {profileData.joined}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 text-center hover:shadow-md transition-shadow">
          <Coffee className="w-8 h-8 text-secondary mx-auto mb-3" />
          <p className="text-3xl font-extrabold text-on-surface mb-1">{profileData.stats.totalCups}</p>
          <p className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">总杯数</p>
        </div>
        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 text-center hover:shadow-md transition-shadow">
          <MapPin className="w-8 h-8 text-tertiary mx-auto mb-3" />
          <p className="text-3xl font-extrabold text-on-surface mb-1">{profileData.stats.uniqueRoasters}</p>
          <p className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">烘焙商</p>
        </div>
        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 text-center hover:shadow-md transition-shadow">
          <Star className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-extrabold text-on-surface mb-1">{profileData.stats.avgRating}</p>
          <p className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">平均评分</p>
        </div>
        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 text-center hover:shadow-md transition-shadow">
          <Trophy className="w-8 h-8 text-error mx-auto mb-3" />
          <p className="text-3xl font-extrabold text-on-surface mb-1">{profileData.stats.streak}</p>
          <p className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">连续打卡天数</p>
        </div>
      </div>

      {/* Rank Summary */}
      <div className="bg-gradient-to-br from-primary-container to-primary-fixed rounded-[2rem] p-8 shadow-sm border border-primary-container relative overflow-hidden mb-12">
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/20 rounded-full blur-3xl"></div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg text-primary font-extrabold text-3xl">
              #{profileData.rank.current}
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-on-primary-container mb-1">{profileData.rank.title}</h3>
              <p className="text-on-primary-container/80 font-bold">排名前 5% 的用户</p>
            </div>
          </div>
          <div className="w-full md:w-1/3">
            <div className="flex justify-between text-sm font-bold text-on-primary-container mb-2">
              <span>距离下一等级进度</span>
              <span>{profileData.rank.progress}%</span>
            </div>
            <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${profileData.rank.progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs & Content */}
      <div>
        <div className="flex justify-between items-end mb-6 border-b border-outline-variant/20 pb-4">
          <div className="flex gap-6">
            <button 
              onClick={() => setActiveTab("journal")}
              className={cn(
                "text-xl font-bold tracking-tight pb-4 -mb-4 border-b-4 transition-colors",
                activeTab === "journal" 
                  ? "text-on-surface border-primary" 
                  : "text-on-surface-variant border-transparent hover:text-on-surface"
              )}
            >
              公开日记
            </button>
            <button 
              onClick={() => setActiveTab("favorites")}
              className={cn(
                "text-xl font-bold tracking-tight pb-4 -mb-4 border-b-4 transition-colors flex items-center gap-2",
                activeTab === "favorites" 
                  ? "text-on-surface border-primary" 
                  : "text-on-surface-variant border-transparent hover:text-on-surface"
              )}
            >
              <Bookmark className="w-5 h-5" /> 收藏
            </button>
          </div>
          <Link to="/history" className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center gap-1">
            查看全部 <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="space-y-6">
          {displayData.map((entry) => (
            <Link to={`/record/${entry.id}`} key={entry.id} className="bg-surface-container-lowest rounded-[2rem] p-6 shadow-sm border border-outline-variant/20 flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow group block">
              {entry.image ? (
                <div className="w-full sm:w-48 h-48 sm:h-auto rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={entry.image} alt={entry.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
              ) : (
                <div className="w-full sm:w-48 h-48 sm:h-auto rounded-2xl bg-surface-container flex items-center justify-center flex-shrink-0">
                  <Coffee className="w-12 h-12 text-on-surface-variant/30" />
                </div>
              )}
              
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-extrabold text-on-surface tracking-tight group-hover:text-primary transition-colors">{entry.name}</h3>
                    <p className="text-on-surface-variant font-bold">{entry.roaster}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-primary-container/30 px-3 py-1.5 rounded-xl">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-bold text-primary">{entry.rating}</span>
                  </div>
                </div>
                <p className="text-on-surface-variant font-medium text-lg leading-relaxed mb-4">"{entry.notes}"</p>
                <div className="mt-auto text-sm font-bold text-on-surface-variant/70 uppercase tracking-wider">
                  {entry.date}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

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
