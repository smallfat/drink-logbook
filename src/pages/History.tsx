import { useState } from "react";
import { Search, Filter, Calendar, Coffee, Star, ChevronDown, MoreVertical, CupSoda, GlassWater, Soup, MoreHorizontal } from "lucide-react";
import { cn } from "../lib/utils";
import { Link } from "react-router-dom";

const mockHistory = [
  {
    id: 1,
    name: "埃塞俄比亚 耶加雪菲",
    category: "咖啡",
    date: "今天, 10:30 AM",
    rating: 4.8,
    tags: ["手冲", "浅焙", "花香"],
    notes: "明亮的酸度，带有茉莉花和佛手柑的香气。非常棒的早晨咖啡。",
    image: "https://picsum.photos/seed/coffee1/400/300"
  },
  {
    id: 2,
    name: "霸王茶姬 伯牙绝弦",
    category: "奶茶",
    date: "昨天, 2:15 PM",
    rating: 4.5,
    tags: ["原叶鲜奶茶", "少冰", "不另外加糖"],
    notes: "茉莉雪芽茶底，清爽不腻，非常顺滑。",
    image: null
  },
  {
    id: 3,
    name: "元气森林 白桃气泡水",
    category: "瓶装饮料",
    date: "10月24日, 8:00 AM",
    rating: 4.2,
    tags: ["0糖0脂0卡", "气泡", "白桃味"],
    notes: "气泡很足，白桃味很香，适合夏天解暑。",
    image: "https://picsum.photos/seed/bottle/400/300"
  },
  {
    id: 4,
    name: "杨枝甘露",
    category: "糖水",
    date: "10月23日, 4:00 PM",
    rating: 4.9,
    tags: ["芒果", "西米露", "椰奶"],
    notes: "芒果很甜，西米露很Q弹，椰奶香味浓郁。",
    image: null
  }
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "咖啡": return <Coffee className="w-6 h-6" />;
    case "奶茶": return <CupSoda className="w-6 h-6" />;
    case "瓶装饮料": return <GlassWater className="w-6 h-6" />;
    case "糖水": return <Soup className="w-6 h-6" />;
    default: return <MoreHorizontal className="w-6 h-6" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "咖啡": return "bg-secondary text-white";
    case "奶茶": return "bg-primary text-white";
    case "瓶装饮料": return "bg-tertiary text-white";
    case "糖水": return "bg-secondary-container text-on-secondary-container";
    default: return "bg-surface-container-high text-on-surface-variant";
  }
};

export function History() {
  const [activeFilter, setActiveFilter] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredHistory = mockHistory.filter(record => {
    const matchesFilter = activeFilter === "全部" 
      ? true 
      : activeFilter === "高分"
        ? record.rating >= 4.5
        : activeFilter === "最近"
          ? true // Assuming mockHistory is already sorted by date
          : record.category === activeFilter;
    
    const matchesSearch = record.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          record.notes?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          record.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-on-surface mb-2 tracking-tight">你的历史记录</h1>
          <p className="text-lg text-on-surface-variant font-medium">总计 142 条记录 • 本周 4 条</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="搜索记录..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl pl-12 pr-4 py-3 font-medium text-on-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            />
          </div>
          <button className="p-3 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl text-on-surface-variant hover:bg-surface-container transition-colors flex items-center justify-center">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex overflow-x-auto pb-4 mb-6 gap-3 hide-scrollbar">
        {["全部", "奶茶", "咖啡", "瓶装饮料", "糖水", "其他", "高分", "最近"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "px-5 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-200 border-2",
              activeFilter === filter
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-primary/50"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Records Grid (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredHistory.map((record, index) => (
          <Link 
            to={`/record/${record.id}`}
            key={record.id} 
            className={cn(
              "bg-surface-container-lowest rounded-[2rem] p-6 shadow-sm border border-outline-variant/20 hover:shadow-md transition-all duration-300 group relative overflow-hidden flex flex-col block",
              index === 0 ? "md:col-span-2 xl:col-span-2 row-span-2" : ""
            )}
          >
            {/* Background Image for featured item */}
            {index === 0 && record.image && (
              <div className="absolute inset-0 z-0">
                <img src={record.image} alt={record.name} className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/80 to-transparent"></div>
              </div>
            )}

            <div className="relative z-10 flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shadow-sm",
                  getCategoryColor(record.category)
                )}>
                  {getCategoryIcon(record.category)}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{record.category}</span>
                  <div className="flex items-center gap-1 text-sm font-medium text-on-surface-variant">
                    <Calendar className="w-3.5 h-3.5" />
                    {record.date}
                  </div>
                </div>
              </div>
              <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors" onClick={(e) => e.preventDefault()}>
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="relative z-10 flex-1">
              <h3 className={cn("font-extrabold text-on-surface mb-2 tracking-tight leading-tight group-hover:text-primary transition-colors", index === 0 ? "text-3xl" : "text-xl")}>
                {record.name}
              </h3>
              
              <div className="flex items-center gap-1 mb-4">
                <Star className="w-5 h-5 fill-primary text-primary" />
                <span className="font-bold text-lg text-on-surface">{record.rating}</span>
              </div>

              {record.notes && (
                <p className={cn("text-on-surface-variant font-medium mb-6 line-clamp-3", index === 0 ? "text-lg" : "text-sm")}>
                  "{record.notes}"
                </p>
              )}
            </div>

            <div className="relative z-10 flex flex-wrap gap-2 mt-auto pt-4 border-t border-outline-variant/20">
              {record.tags.map(tag => (
                <span key={tag} className="px-3 py-1.5 rounded-lg bg-surface-container text-xs font-semibold text-on-surface-variant">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button className="px-6 py-3 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl font-bold text-on-surface hover:bg-surface-container transition-colors flex items-center gap-2">
          加载更多 <ChevronDown className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
}

