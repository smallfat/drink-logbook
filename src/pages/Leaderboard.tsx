import { Trophy, Medal, Award, ChevronUp, ChevronDown, Minus, Globe, Users } from "lucide-react";
import { cn } from "../lib/utils";
import { useState } from "react";

const globalData = [
  { rank: 1, name: "Alex Chen", handle: "@alexc", score: 2450, trend: "up", avatar: "https://i.pravatar.cc/150?u=1" },
  { rank: 2, name: "Sam Taylor", handle: "@samt", score: 2310, trend: "same", avatar: "https://i.pravatar.cc/150?u=2" },
  { rank: 3, name: "Jordan Lee", handle: "@jlee", score: 2180, trend: "down", avatar: "https://i.pravatar.cc/150?u=3" },
  { rank: 4, name: "Casey Smith", handle: "@caseys", score: 1950, trend: "up", avatar: "https://i.pravatar.cc/150?u=4" },
  { rank: 5, name: "Riley Davis", handle: "@rileyd", score: 1820, trend: "same", avatar: "https://i.pravatar.cc/150?u=5" },
  { rank: 6, name: "Morgan White", handle: "@morganw", score: 1750, trend: "up", avatar: "https://i.pravatar.cc/150?u=6" },
  { rank: 7, name: "Jamie Brown", handle: "@jamieb", score: 1680, trend: "down", avatar: "https://i.pravatar.cc/150?u=7" },
  { rank: 42, name: "你", handle: "@sommelier_cj", score: 850, trend: "up", avatar: "https://i.pravatar.cc/150?u=you", isMe: true },
];

const friendsData = [
  { rank: 1, name: "Jordan Lee", handle: "@jlee", score: 2180, trend: "same", avatar: "https://i.pravatar.cc/150?u=3" },
  { rank: 2, name: "Riley Davis", handle: "@rileyd", score: 1820, trend: "up", avatar: "https://i.pravatar.cc/150?u=5" },
  { rank: 3, name: "你", handle: "@sommelier_cj", score: 850, trend: "up", avatar: "https://i.pravatar.cc/150?u=you", isMe: true },
  { rank: 4, name: "Jamie Brown", handle: "@jamieb", score: 1680, trend: "down", avatar: "https://i.pravatar.cc/150?u=7" },
  { rank: 5, name: "Taylor Swift", handle: "@tswift", score: 1420, trend: "same", avatar: "https://i.pravatar.cc/150?u=8" },
  { rank: 6, name: "Chris Evans", handle: "@cevans", score: 1200, trend: "down", avatar: "https://i.pravatar.cc/150?u=9" },
  { rank: 7, name: "Emma Stone", handle: "@estone", score: 950, trend: "up", avatar: "https://i.pravatar.cc/150?u=10" },
];

export function Leaderboard() {
  const [view, setView] = useState<"global" | "friends">("global");
  
  const leaderboardData = view === "global" ? globalData : friendsData;
  const myData = leaderboardData.find(u => u.isMe) || leaderboardData[leaderboardData.length - 1];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500 relative min-h-[calc(100vh-80px)]">
      
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface mb-3 tracking-tight">排行榜</h1>
        <p className="text-lg text-on-surface-variant font-medium">本月顶级品鉴师</p>
      </div>

      {/* Toggle */}
      <div className="flex justify-center mb-12">
        <div className="bg-surface-container-low p-1.5 rounded-2xl flex gap-1 border border-outline-variant/20 shadow-sm">
          <button 
            onClick={() => setView("global")}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300",
              view === "global" 
                ? "bg-surface-container-lowest text-primary shadow-sm" 
                : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest/50"
            )}
          >
            <Globe className="w-4 h-4" /> 全球
          </button>
          <button 
            onClick={() => setView("friends")}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300",
              view === "friends" 
                ? "bg-surface-container-lowest text-primary shadow-sm" 
                : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest/50"
            )}
          >
            <Users className="w-4 h-4" /> 朋友
          </button>
        </div>
      </div>

      {/* Podium (Top 3) */}
      <div className="flex justify-center items-end gap-2 sm:gap-6 mb-16 h-64">
        {/* Rank 2 */}
        <div className="flex flex-col items-center w-1/3 max-w-[120px]">
          <div className="relative mb-4">
            <img src={leaderboardData[1].avatar} alt={leaderboardData[1].name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-surface-container-lowest shadow-md object-cover" referrerPolicy="no-referrer" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-surface-container-lowest rounded-full flex items-center justify-center shadow-sm border border-outline-variant/30 text-secondary font-bold">2</div>
          </div>
          <div className="text-center mb-2">
            <p className="font-bold text-on-surface text-sm sm:text-base truncate w-full">{leaderboardData[1].name}</p>
            <p className="text-xs text-on-surface-variant">{leaderboardData[1].score} 分</p>
          </div>
          <div className="w-full h-24 bg-gradient-to-t from-secondary-container to-secondary-container/50 rounded-t-2xl border-t-4 border-secondary/50 flex items-end justify-center pb-4">
            <Medal className="w-6 h-6 text-secondary" />
          </div>
        </div>

        {/* Rank 1 */}
        <div className="flex flex-col items-center w-1/3 max-w-[140px] z-10">
          <div className="relative mb-4">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <Trophy className="w-8 h-8 text-primary fill-primary/20" />
            </div>
            <img src={leaderboardData[0].avatar} alt={leaderboardData[0].name} className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-primary shadow-lg object-cover" referrerPolicy="no-referrer" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-sm text-white font-bold">1</div>
          </div>
          <div className="text-center mb-2">
            <p className="font-bold text-on-surface text-base sm:text-lg truncate w-full">{leaderboardData[0].name}</p>
            <p className="text-sm font-bold text-primary">{leaderboardData[0].score} 分</p>
          </div>
          <div className="w-full h-32 bg-gradient-to-t from-primary-container to-primary-container/50 rounded-t-2xl border-t-4 border-primary flex items-end justify-center pb-4 shadow-lg shadow-primary/20">
            <Award className="w-8 h-8 text-primary" />
          </div>
        </div>

        {/* Rank 3 */}
        <div className="flex flex-col items-center w-1/3 max-w-[120px]">
          <div className="relative mb-4">
            <img src={leaderboardData[2].avatar} alt={leaderboardData[2].name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-surface-container-lowest shadow-md object-cover" referrerPolicy="no-referrer" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-surface-container-lowest rounded-full flex items-center justify-center shadow-sm border border-outline-variant/30 text-tertiary font-bold">3</div>
          </div>
          <div className="text-center mb-2">
            <p className="font-bold text-on-surface text-sm sm:text-base truncate w-full">{leaderboardData[2].name}</p>
            <p className="text-xs text-on-surface-variant">{leaderboardData[2].score} 分</p>
          </div>
          <div className="w-full h-20 bg-gradient-to-t from-tertiary-container to-tertiary-container/50 rounded-t-2xl border-t-4 border-tertiary/50 flex items-end justify-center pb-4">
            <Medal className="w-6 h-6 text-tertiary" />
          </div>
        </div>
      </div>

      {/* List */}
      <div className="bg-surface-container-lowest rounded-[2rem] shadow-sm border border-outline-variant/20 overflow-hidden mb-24">
        <div className="divide-y divide-outline-variant/10">
          {leaderboardData.slice(3).map((user) => (
            <div key={user.rank} className={cn("flex items-center p-4 sm:p-6 hover:bg-surface-container-low transition-colors", user.isMe ? "bg-primary/5" : "")}>
              <div className="w-12 text-center font-bold text-on-surface-variant text-lg">
                {user.rank}
              </div>
              <div className="flex-shrink-0 mx-4">
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-on-surface truncate">{user.name}</p>
                <p className="text-sm text-on-surface-variant truncate">{user.handle}</p>
              </div>
              <div className="text-right flex items-center gap-4">
                <span className="font-bold text-on-surface">{user.score}</span>
                <div className="w-6 flex justify-center">
                  {user.trend === 'up' && <ChevronUp className="w-5 h-5 text-primary" />}
                  {user.trend === 'down' && <ChevronDown className="w-5 h-5 text-error" />}
                  {user.trend === 'same' && <Minus className="w-5 h-5 text-on-surface-variant" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky "My Rank" Bar */}
      <div className="fixed bottom-[80px] md:bottom-8 left-0 md:left-64 right-0 px-4 sm:px-6 lg:px-8 z-40 pointer-events-none">
        <div className="max-w-4xl mx-auto pointer-events-auto">
          <div className="bg-primary text-white rounded-[2rem] p-4 sm:p-6 shadow-xl shadow-primary/20 flex items-center border border-primary-fixed/30 backdrop-blur-md">
            <div className="w-12 text-center font-extrabold text-xl">
              {myData.rank}
            </div>
            <div className="flex-shrink-0 mx-4">
              <img src={myData.avatar} alt="你" className="w-12 h-12 rounded-full border-2 border-white/50 object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold truncate text-lg">你</p>
              <p className="text-sm text-primary-fixed truncate">继续保持！距离下一名还差 120 分。</p>
            </div>
            <div className="text-right flex items-center gap-4">
              <span className="font-bold text-xl">{myData.score}</span>
              <div className="w-6 flex justify-center">
                {myData.trend === 'up' && <ChevronUp className="w-6 h-6 text-primary-fixed" />}
                {myData.trend === 'down' && <ChevronDown className="w-6 h-6 text-primary-fixed" />}
                {myData.trend === 'same' && <Minus className="w-6 h-6 text-primary-fixed" />}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
