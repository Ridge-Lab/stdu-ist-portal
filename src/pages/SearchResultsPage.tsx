import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  buildFullSearchIndex,
  searchIndexItems,
  SearchResultItem,
} from '../utils/searchIndex';
import { BrandEmblem } from '../components/BrandEmblem';

const CATEGORIES = [
  '全部',
  '新闻与通知',
  '师资与领导',
  '科研平台',
  '专业与竞赛',
  '办事与下载',
  '栏目直达',
] as const;

function highlightMatches(text: string, rawQuery: string): React.ReactNode {
  const q = rawQuery.trim();
  if (!q) return text;
  const terms = q
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (terms.length === 0) return text;
  const splitRegex = new RegExp(`(${terms.join('|')})`, 'gi');
  const exactRegex = new RegExp(`^(?:${terms.join('|')})$`, 'i');
  const parts = text.split(splitRegex);
  return parts.map((part, i) =>
    exactRegex.test(part) ? (
      <span key={i} className="text-[#C82829]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

/**
 * 1:1 复刻清华大学全站检索页（search.tsinghua.edu.cn）版式：
 * - 顶部铁大蓝渐变品牌通栏（左双徽校名 + 右“学院首页”返回入口）
 * - 跨界浮于蓝白交界处的宽幅白底斜切搜索卡（大号无框输入框 + 底部蓝色细线 + 右侧放大镜，无常用检索标签）
 * - 左侧简洁通栏检索结果流（蓝字标题 + 红字关键词高亮 + 灰字摘要 + 淡灰蓝来源与日期）
 * - 右侧极简圆点最新院闻动态栏
 */
export const SearchResultsPage: React.FC = () => {
  const { notices, downloads, leaders } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';

  const [inputValue, setInputValue] = useState(urlQuery);
  const [activeCategory, setActiveCategory] = useState<string>('全部');

  useEffect(() => {
    setInputValue(urlQuery);
    setActiveCategory('全部');
  }, [urlQuery]);

  const indexData = useMemo<SearchResultItem[]>(
    () => buildFullSearchIndex(notices, downloads, leaders),
    [notices, downloads, leaders]
  );

  const allMatches = useMemo(
    () => searchIndexItems(indexData, urlQuery, '全部'),
    [indexData, urlQuery]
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

  const recentNews = useMemo(() => notices.slice(0, 7), [notices]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputValue.trim();
    if (cleaned) {
      setSearchParams({ q: cleaned });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-[82vh] bg-white">
      {/* =================================================================
          1. TSINGHUA-STYLE ROYAL BLUE GRADIENT SEARCH BANNER
      ================================================================= */}
      <header
        className="w-full text-white"
        style={{
          background: 'linear-gradient(95deg, #162E76 0%, #2447A6 58%, #1E4BD1 100%)',
        }}
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-[84px] sm:pb-[104px] flex items-center justify-between gap-3">
          <Link to="/" className="min-w-0 shrink">
            <BrandEmblem size="sm" inverted showSubtitles />
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] text-white/90 hover:text-white transition-colors shrink-0"
          >
            <span className="w-[18px] h-[18px] rounded-full bg-white/85 text-[#1B3A8F] inline-flex items-center justify-center">
              <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
            <span>信息学院首页</span>
          </Link>
        </div>
      </header>

      {/* =================================================================
          2. OVERLAPPING WHITE DIAGONAL-CUT SEARCH BAR SLAB
      ================================================================= */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 -mt-[56px] sm:-mt-[72px] relative z-10">
        <div
          className="bg-white pt-5 sm:pt-7 pb-3 sm:pb-4 px-5 sm:px-10 shadow-[0_6px_24px_rgba(15,23,42,0.04)]"
          style={{
            clipPath: 'polygon(0 0, 99.2% 0, 100% 100%, 0 100%)',
          }}
        >
          <form
            onSubmit={handleSubmit}
            className="flex items-center border-b-[2px] border-[#1E3C87] pb-2.5 sm:pb-3.5 gap-3"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="输入关键词检索全站内容..."
              className="w-full text-[19px] sm:text-[24px] font-normal text-[#222222] placeholder:text-[#B0B6C4] bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              aria-label="搜索"
              className="text-[#333333] hover:text-[#1E3C87] transition-colors shrink-0 p-1"
            >
              <Search className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.6]" />
            </button>
          </form>

          {/* Quiet scope description + minimal subtle category links */}
          <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <p className="text-[12.5px] text-[#9A9FA8]">
              搜索范围覆盖信息科学与技术学院新闻通知、师资名录、科研平台、人才培养与办事指南
              {urlQuery.trim() ? `，共找到 ${filtered.length} 条相关结果` : `，共收录 ${allMatches.length} 条公开信息`}
            </p>

            {/* Minimal Tsinghua-style text filter row (only non-empty categories) */}
            <div className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-4 gap-y-1.5 text-[12.5px] shrink-0">
              {CATEGORIES.filter((cat) => cat === '全部' || (categoryCounts[cat] || 0) > 0).map((cat) => {
                const active = activeCategory === cat;
                const count = categoryCounts[cat] || 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap transition-colors pb-0.5 border-b ${
                      active
                        ? 'text-[#1E3C87] border-[#1E3C87] font-medium'
                        : 'text-[#888E9B] border-transparent hover:text-[#1E3C87]'
                    }`}
                  >
                    {cat}
                    {cat !== '全部' && <span className="ml-0.5 opacity-75">({count})</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          3. TWO-COLUMN EDITORIAL RESULTS & RIGHT LATEST NEWS RAIL
      ================================================================= */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-16 sm:pb-24">
        <div className="px-1 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 8 Columns: Clean Editorial Search Results */}
          <div className="lg:col-span-8 min-w-0">
            {filtered.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-[17px] text-[#333333]">
                  未找到包含“<span className="text-[#C82829]">{urlQuery}</span>”的相关信息
                </p>
                <p className="text-[13.5px] text-[#888888] mt-2">
                  建议检查关键词拼写，或缩短关键词后重新检索。
                </p>
              </div>
            ) : (
              <div className="space-y-8 sm:space-y-9">
                {filtered.map((item) => {
                  const dateMatch = item.subtitle.match(/^(\d{4}-\d{2}-\d{2})\s*[·\-]?\s*/);
                  const extractedDate = dateMatch ? dateMatch[1] : '';
                  const cleanExcerpt = dateMatch ? item.subtitle.slice(dateMatch[0].length) : item.subtitle;
                  return (
                    <article key={item.id} className="group">
                      <Link to={item.path} className="block">
                        <h2 className="text-[18px] sm:text-[20px] font-normal text-[#1E3C87] group-hover:underline underline-offset-4 leading-[1.45]">
                          {highlightMatches(item.title, urlQuery)}
                        </h2>
                        {cleanExcerpt && (
                          <p className="text-[13.5px] sm:text-[14px] text-[#555555] leading-[1.78] mt-2 line-clamp-3">
                            {highlightMatches(cleanExcerpt, urlQuery)}
                          </p>
                        )}
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-[#8E9AB8]">
                          <span>信息科学与技术学院-{item.category}</span>
                          {extractedDate && <span className="text-[#9FA6B5]">{extractedDate}</span>}
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 4 Columns: Tsinghua-Style Quiet Dot List of Recent News */}
          <aside className="lg:col-span-4 lg:border-l lg:border-[#EEEEEE] lg:pl-8 pt-6 lg:pt-1 border-t border-[#EEEEEE] lg:border-t-0">
            <ul className="space-y-4">
              {recentNews.map((item, idx) => (
                <li key={item.id} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full mt-[9px] shrink-0 ${
                      idx === 1 ? 'bg-[#E59B38]' : 'bg-[#B5BCCA]'
                    }`}
                  />
                  <Link
                    to={`/notices/detail/${item.id}`}
                    className="text-[13.5px] text-[#333333] hover:text-[#1E3C87] leading-[1.65] transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
};
