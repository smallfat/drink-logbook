import { useState } from "react";
import { Coffee, Calendar, Globe, Lock, Check, ChevronDown, Sparkles, Star } from "lucide-react";
import { cn } from "../lib/utils";
import { useNavigate } from "react-router-dom";

export function Record() {
  const [category, setCategory] = useState("奶茶");
  const [visibility, setVisibility] = useState("公开");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [rating, setRating] = useState(0);
  const navigate = useNavigate();

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
        
        {/* Left Column - Visual/Inspiration (Hidden on small screens) */}
        <div className="hidden lg:flex flex-col w-1/3 sticky top-8">
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-lg group">
            <img 
              src="https://picsum.photos/seed/beverage/800/1000" 
              alt="Beverage" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8">
              <h2 className="text-3xl font-extrabold text-white mb-2 leading-tight">记录你的<br/>体验。</h2>
              <p className="text-white/80 font-medium text-lg">每一杯都有一个故事。</p>
            </div>
          </div>
          
          <div className="mt-8 bg-primary-container/30 rounded-3xl p-6 border border-primary-container/50">
            <div className="flex items-center gap-2 mb-3 text-primary">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-bold text-lg">品鉴提示</h3>
            </div>
            <p className="text-on-surface-variant font-medium leading-relaxed">
              品鉴时，尝试闭上眼睛，深呼吸，感受饮品带来的香气和层次感。记录下你最直观的感受。
            </p>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="w-full lg:w-2/3 max-w-2xl">
          <div className="mb-10">
            <h1 className="text-4xl font-extrabold text-on-surface mb-3 tracking-tight">新记录</h1>
            <p className="text-lg text-on-surface-variant font-medium">今天品鉴什么？</p>
          </div>

          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); navigate('/'); }}>
            
            {/* Category Selection */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-on-surface uppercase tracking-wider">分类</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {["奶茶", "咖啡", "瓶装饮料", "糖水", "其他"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "py-4 px-4 rounded-2xl font-semibold text-center transition-all duration-200 border-2",
                      category === cat 
                        ? "bg-primary text-white border-primary shadow-md scale-[1.02]" 
                        : "bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-primary/50 hover:bg-surface-container"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Beverage Name */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-on-surface uppercase tracking-wider">饮品名称</label>
              <input 
                type="text" 
                placeholder="例如：埃塞俄比亚耶加雪菲、霸王茶姬伯牙绝弦..." 
                className="w-full bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl px-6 py-4 text-lg font-medium text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
              />
            </div>

            {/* Rating */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-on-surface uppercase tracking-wider">评分</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star} 
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-2 hover:scale-110 transition-transform focus:outline-none"
                  >
                    <Star className={cn("w-8 h-8", star <= rating ? "fill-primary text-primary" : "text-outline-variant")} />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Select Tags */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-on-surface uppercase tracking-wider">快捷标签</label>
              <div className="flex flex-wrap gap-2">
                {["手冲", "浓缩", "浅焙", "果香", "花香", "冰饮"].map((tag) => (
                  <button 
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={cn(
                      "px-4 py-2 rounded-xl font-semibold text-sm transition-colors border",
                      selectedTags.includes(tag)
                        ? "bg-primary text-white border-primary shadow-sm"
                        : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant border-outline-variant/20"
                    )}
                  >
                    {selectedTags.includes(tag) ? "✓" : "+"} {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Date & Time */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-on-surface uppercase tracking-wider">日期与时间</label>
              <div className="relative">
                <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-on-surface-variant" />
                <input 
                  type="datetime-local" 
                  className="w-full bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl pl-14 pr-6 py-4 text-lg font-medium text-on-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all appearance-none"
                  defaultValue={new Date().toISOString().slice(0, 16)}
                />
              </div>
            </div>

            {/* Visibility */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-on-surface uppercase tracking-wider">可见性</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setVisibility("公开")}
                  className={cn(
                    "flex items-center justify-center gap-3 py-4 px-4 rounded-2xl font-semibold transition-all duration-200 border-2",
                    visibility === "公开"
                      ? "bg-primary-container text-on-primary-container border-primary-container shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-primary/50"
                  )}
                >
                  <Globe className="w-5 h-5" /> 公开
                </button>
                <button
                  type="button"
                  onClick={() => setVisibility("私密")}
                  className={cn(
                    "flex items-center justify-center gap-3 py-4 px-4 rounded-2xl font-semibold transition-all duration-200 border-2",
                    visibility === "私密"
                      ? "bg-surface-container-high text-on-surface border-surface-container-high shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-on-surface-variant/50"
                  )}
                >
                  <Lock className="w-5 h-5" /> 私密
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl py-5 text-xl font-bold shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Check className="w-6 h-6" /> 保存记录
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
