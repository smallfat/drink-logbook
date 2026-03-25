import { Link } from "react-router-dom";
import { Coffee, Trophy, TrendingUp, ChevronRight, Search, Bell, Sparkles, MapPin, X, CupSoda } from "lucide-react";
import { cn } from "../lib/utils";
import { useState } from "react";

export function Home() {
  const [showTip, setShowTip] = useState(true);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500 pb-24 md:pb-8">
      {/* Mobile Top Nav */}
      <header className="md:hidden flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-headline font-bold text-xl shadow-sm">
            CJ
          </div>
          <span className="font-headline font-bold text-xl text-on-surface tracking-tight">Curated Journal</span>
        </div>
        <div className="flex gap-2">
          <Link to="/history" className="p-2 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface-variant">
            <Search className="w-6 h-6" />
          </Link>
          <Link to="/notifications" className="p-2 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface-variant relative">
            <Bell className="w-6 h-6" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface-container"></span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface mb-2 tracking-tight">
          早上好，<span className="text-primary">品鉴师。</span>
        </h1>
        <p className="text-lg text-on-surface-variant font-medium">准备好记录下一次品鉴体验了吗？</p>
      </section>

      {/* Summary Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary-container/30 rounded-full blur-2xl group-hover:bg-primary-container/50 transition-colors"></div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-on-surface-variant font-semibold">今日</h3>
            <div className="p-2 bg-primary-container rounded-xl text-on-primary-container">
              <Coffee className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-on-surface">2</span>
            <span className="text-on-surface-variant font-medium">杯</span>
          </div>
          <p className="text-sm text-primary mt-2 font-medium flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> 保持良好
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-secondary-container/30 rounded-full blur-2xl group-hover:bg-secondary-container/50 transition-colors"></div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-on-surface-variant font-semibold">本周</h3>
            <div className="p-2 bg-secondary-container rounded-xl text-on-secondary-container">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-on-surface">14</span>
            <span className="text-on-surface-variant font-medium">杯</span>
          </div>
          <p className="text-sm text-on-surface-variant mt-2 font-medium">平均 2.1 杯/天</p>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-tertiary-container/30 rounded-full blur-2xl group-hover:bg-tertiary-container/50 transition-colors"></div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-on-surface-variant font-semibold">当前排名</h3>
            <div className="p-2 bg-tertiary-container rounded-xl text-on-tertiary-container">
              <Trophy className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-on-surface">#42</span>
            <span className="text-on-surface-variant font-medium">全球</span>
          </div>
          <p className="text-sm text-tertiary mt-2 font-medium flex items-center gap-1">
            本月前 5%
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recent Records */}
          <section>
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-bold text-on-surface tracking-tight">最近记录</h2>
              <Link to="/history" className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center gap-1">
                查看全部 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {/* Record Item 1 */}
              <Link to="/record/1" className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-outline-variant/20 flex items-center gap-5 hover:bg-surface-container-low transition-colors group">
                <div className="w-16 h-16 rounded-2xl bg-secondary-container flex items-center justify-center text-on-secondary-container flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Coffee className="w-8 h-8" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-lg text-on-surface truncate">埃塞俄比亚 耶加雪菲</h4>
                    <span className="text-sm font-medium text-on-surface-variant whitespace-nowrap ml-2">10:30 AM</span>
                  </div>
                  <p className="text-on-surface-variant text-sm truncate mb-2">手冲 • 浅焙 • 花香</p>
                  <div className="flex gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-semibold text-on-surface-variant">咖啡</span>
                    <span className="px-2.5 py-1 rounded-lg bg-primary-container/50 text-xs font-semibold text-on-primary-container">4.8 ★</span>
                  </div>
                </div>
              </Link>

              {/* Record Item 2 */}
              <Link to="/record/2" className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-outline-variant/20 flex items-center gap-5 hover:bg-surface-container-low transition-colors group">
                <div className="w-16 h-16 rounded-2xl bg-tertiary-container flex items-center justify-center text-on-tertiary-container flex-shrink-0 group-hover:scale-105 transition-transform">
                  <CupSoda className="w-8 h-8" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-lg text-on-surface truncate">霸王茶姬 伯牙绝弦</h4>
                    <span className="text-sm font-medium text-on-surface-variant whitespace-nowrap ml-2">昨天</span>
                  </div>
                  <p className="text-on-surface-variant text-sm truncate mb-2">原叶鲜奶茶 • 少冰</p>
                  <div className="flex gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-semibold text-on-surface-variant">奶茶</span>
                    <span className="px-2.5 py-1 rounded-lg bg-primary-container/50 text-xs font-semibold text-on-primary-container">4.5 ★</span>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        </div>

        {/* Sidebar Content */}
        <div className="space-y-8">
          {/* Insights & Tips */}
          {showTip && (
            <section className="bg-primary text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <button onClick={() => setShowTip(false)} className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/20 transition-colors z-20">
                <X className="w-5 h-5 text-white/80" />
              </button>
              <div className="flex items-center gap-2 mb-4 relative z-10">
                <Sparkles className="w-5 h-5 text-primary-fixed" />
                <h3 className="font-bold text-lg">品鉴师提示</h3>
              </div>
              <p className="text-primary-fixed/90 font-medium leading-relaxed relative z-10">
                您最近比较喜欢浅度烘焙。尝试将水温调低至 90°C (194°F)，以突出那些精致的花香。
              </p>
              <button onClick={() => setShowTip(false)} className="mt-6 px-5 py-2.5 bg-white text-primary rounded-xl font-bold text-sm hover:bg-primary-fixed transition-colors relative z-10">
                知道了
              </button>
            </section>
          )}

          {/* Discover */}
          <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20">
            <h3 className="font-bold text-lg text-on-surface mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-secondary" />
              发现附近
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4 items-center group cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-surface-container overflow-hidden">
                  <img src="https://picsum.photos/seed/cafe1/100/100" alt="Cafe" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors">The Roastery</h4>
                  <p className="text-sm text-on-surface-variant">距离 0.8 英里 • 精品咖啡</p>
                </div>
              </div>
              <div className="flex gap-4 items-center group cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-surface-container overflow-hidden">
                  <img src="https://picsum.photos/seed/cafe2/100/100" alt="Cafe" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors">Matcha House</h4>
                  <p className="text-sm text-on-surface-variant">距离 1.2 英里 • 日本茶</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

