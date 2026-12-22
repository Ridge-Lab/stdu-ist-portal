import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Compass,
  FileDown,
  FlaskConical,
  Search,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  buildFullSearchIndex,
  searchIndexItems,
  SearchResultItem,
} from '../utils/searchIndex';

const HOT_KEYWORDS = [
  '睿抗',
  '人工智能',
  '电磁环境',
  '马新娜',
  '潘晓',
  '刘卫东',
  '培养方案',
  '网页设计大赛',
  '王复员',
  '用印',
];

const CATEGORIES = ['全部', '新闻与通知', '师资与领导', '科研平台', '专业与竞赛', '办事与下载', '栏目直达'] as const;

function highlightMatches(text: string, rawQuery: string): React.ReactNode {
  const q = rawQuery.trim();
  if (!q) return text;
  const terms = q
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (terms.length === 0) return text;
  const regex = new RegExp(`(${terms.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-[#FFF3BF] text-[#1E317A] px-0.5 rounded-sm font-semibold">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export const GlobalSearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    notices,
    downloads,
    leaders,
  } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setActiveCategory('全部');
      window.setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 40);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const indexData = useMemo<SearchResultItem[]>(
    () => buildFullSearchIndex(notices, downloads, leaders),
    [notices, downloads, leaders]
  );

  // All matches across all categories (used to show real hit counts on each category tab!)
  const allMatches = useMemo(
    () => searchIndexItems(indexData, searchQuery, '全部'),
    [indexData, searchQuery]
  );

  const filtered = useMemo(
    () =>
      activeCategory === '全部'
        ? allMatches
        : allMatches.filter((item) => item.category === activeCategory),
    [allMatches, activeCategory]
  );

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { 全部: allMatches.length };
    for (const item of allMatches) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [allMatches]);

  if (!isSearchOpen) return null;

  const handleGo = (path: string) => {
    setIsSearchOpen(false);
    navigate(path);
  };

  const getCategoryIcon = (cat: SearchResultItem['category']) => {
    switch (cat) {
      case '新闻与通知':
        return <Bell className="w-4 h-4 text-[#243E8E]" />;
      case '师资与领导':
        return <Users className="w-4 h-4 text-[#243E8E]" />;
      case '科研平台':
        return <FlaskConical className="w-4 h-4 text-[#243E8E]" />;
      case '专业与竞赛':
        return <BookOpen className="w-4 h-4 text-[#243E8E]" />;
      case '办事与下载':
        return <FileDown className="w-4 h-4 text-[#243E8E]" />;
      default:
        return <Compass className="w-4 h-4 text-[#243E8E]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[7vh] px-4 bg-slate-950/55 backdrop-blur-xs"
      onClick={() => setIsSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="全站搜索"
    >
      <div
        className="w-full max-w-4xl bg-white dark:bg-slate-900 shadow-2xl border border-[#DCDFE8] dark:border-slate-700 overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-[#E7E9F0] dark:border-slate-800">
          <Search className="w-5 h-5 text-[#243E8E] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="输入任意关键词：如 睿抗、人工智能、马新娜、电磁环境、培养方案、用印..."
            className="flex-1 bg-transparent text-base sm:text-[17px] text-[#222222] dark:text-white placeholder:text-[#999999] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                inputRef.current?.focus();
              }}
              className="text-xs text-[#666666] hover:text-[#222222] px-2.5 py-1 border border-[#E2E5EE]"
            >
              清空
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="关闭搜索"
            className="p-1.5 text-[#777777] hover:text-[#222222]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filter Tabs with Real Match Counts */}
        <div className="px-6 py-3 bg-[#FAFBFD] dark:bg-slate-900/80 border-b border-[#E7E9F0] dark:border-slate-800 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const count = categoryCounts[cat] || 0;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-[13.5px] transition-colors ${
                  active
                    ? 'bg-[#243E8E] text-white font-medium'
                    : 'bg-white dark:bg-slate-800 text-[#444444] dark:text-slate-300 border border-[#E2E5EE] dark:border-slate-700 hover:border-[#243E8E] hover:text-[#243E8E]'
                }`}
              >
                {cat}
                <span className={`ml-1.5 text-xs ${active ? 'text-white/80' : 'text-[#999999]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Hot Keywords */}
        <div className="px-6 py-2.5 border-b border-[#EFEFEF] dark:border-slate-800 flex flex-wrap items-center gap-2 text-[13px]">
          <span className="text-[#888888]">常用检索：</span>
          {HOT_KEYWORDS.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => setSearchQuery(kw)}
              className={`px-2.5 py-0.5 transition-colors ${
                searchQuery.trim() === kw
                  ? 'bg-[#243E8E] text-white'
                  : 'text-[#243E8E] hover:bg-[#EEF2FA]'
              }`}
            >
              {kw}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[56vh] overflow-y-auto divide-y divide-[#F0F1F5] dark:divide-slate-800">
          {filtered.length === 0 ? (
            <div className="py-14 px-6 text-center space-y-2">
              <div className="text-base font-medium text-[#333333] dark:text-slate-300">
                未找到包含“{searchQuery}”的相关条目
              </div>
              <p className="text-sm text-[#888888]">
                建议精简关键词（例如搜“睿抗”“人工智能”“马新娜”“用印”）或切换上方分类标签。
              </p>
            </div>
          ) : (
            filtered.slice(0, 40).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleGo(item.path)}
                className="w-full text-left px-6 py-4 hover:bg-[#F5F7FC] dark:hover:bg-slate-800/70 transition-colors flex items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-9 h-9 bg-[#F0F3FA] dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                    {getCategoryIcon(item.category)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12.5px] text-[#243E8E] dark:text-sky-400 font-medium shrink-0">
                        [{item.category}]
                      </span>
                      <span className="font-semibold text-[15.5px] text-[#1E2433] dark:text-white group-hover:text-[#243E8E] transition-colors">
                        {highlightMatches(item.title, searchQuery)}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[#666666] dark:text-slate-400 line-clamp-1 mt-1">
                      {highlightMatches(item.subtitle, searchQuery)}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#BBBBBB] group-hover:text-[#243E8E] group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))
          )}
        </div>

        {/* Footer Summary */}
        <div className="px-6 py-3 bg-[#FAFBFD] dark:bg-slate-900/90 border-t border-[#E7E9F0] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#777777]">
          <span>
            {searchQuery.trim()
              ? `关键词“${searchQuery.trim()}”共匹配 ${filtered.length} 条结果，点击任意条目直达`
              : `全站已索引 ${indexData.length} 条内容（含新闻、通知、领导师资、科研平台、专业竞赛与下载）`}
          </span>
          <span>按 ESC 关闭 · 支持空格多词联合查询</span>
        </div>
      </div>
    </div>
  );
};
