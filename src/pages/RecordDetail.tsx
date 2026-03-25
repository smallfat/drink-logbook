import { ArrowLeft, Star, Calendar, MapPin, Share2, Edit3, Check, Heart, MessageCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";

export function RecordDetail() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(12);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleLike = () => {
    setLiked(!liked);
    setLikesCount(prev => liked ? prev - 1 : prev + 1);
  };
  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500 pb-24 relative">
      <div className="flex items-center justify-between mb-8">
        <Link to="/history" className="p-2 bg-surface-container-lowest rounded-full hover:bg-surface-container transition-colors">
          <ArrowLeft className="w-6 h-6 text-on-surface" />
        </Link>
        <div className="flex gap-2 relative">
          <button onClick={handleShare} className="p-2 bg-surface-container-lowest rounded-full hover:bg-surface-container transition-colors">
            {copied ? <Check className="w-5 h-5 text-primary" /> : <Share2 className="w-5 h-5 text-on-surface" />}
          </button>
          {copied && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface-container-highest text-on-surface px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap shadow-md animate-in fade-in slide-in-from-bottom-2">
              已复制链接
            </div>
          )}
          <Link to="/record" className="p-2 bg-surface-container-lowest rounded-full hover:bg-surface-container transition-colors inline-flex">
            <Edit3 className="w-5 h-5 text-on-surface" />
          </Link>
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded-[2rem] shadow-sm border border-outline-variant/20 overflow-hidden">
        <div className="h-64 sm:h-80 w-full relative">
          <img src="https://picsum.photos/seed/coffee1/800/400" alt="Coffee" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
              <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-lg uppercase tracking-wider mb-2 inline-block">咖啡</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">埃塞俄比亚 耶加雪菲</h1>
            </div>
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-xl text-white">
              <Star className="w-5 h-5 fill-current text-yellow-400" />
              <span className="font-bold text-lg">4.8</span>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap gap-4 text-sm font-medium text-on-surface-variant">
            <div className="flex items-center gap-1.5 bg-surface-container px-3 py-1.5 rounded-lg">
              <Calendar className="w-4 h-4" /> 今天, 10:30 AM
            </div>
            <div className="flex items-center gap-1.5 bg-surface-container px-3 py-1.5 rounded-lg">
              <MapPin className="w-4 h-4" /> The Roastery
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-on-surface mb-3">风味标签</h3>
            <div className="flex flex-wrap gap-2">
              {["手冲", "浅焙", "花香", "柑橘", "明亮酸度"].map(tag => (
                <span key={tag} className="px-3 py-1.5 rounded-lg bg-primary-container/30 text-on-primary-container font-semibold text-sm border border-primary-container/50">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-on-surface mb-3">品鉴笔记</h3>
            <p className="text-on-surface-variant leading-relaxed text-lg">
              明亮的酸度，带有茉莉花和佛手柑的香气。非常棒的早晨咖啡。随着温度降低，甜感更加明显，余韵悠长。
            </p>
          </div>

          <div className="pt-6 border-t border-outline-variant/20 flex gap-4">
            <button 
              onClick={toggleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-colors ${liked ? 'bg-error/10 text-error' : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'}`}
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
              {likesCount}
            </button>
            <button onClick={() => showToast("评论功能开发中")} className="flex items-center gap-2 px-4 py-2 bg-surface-container hover:bg-surface-container-high rounded-xl font-bold text-on-surface-variant transition-colors">
              <MessageCircle className="w-5 h-5" />
              评论
            </button>
          </div>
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
