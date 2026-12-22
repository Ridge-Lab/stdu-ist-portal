import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Globe,
  Home,
  LogOut,
  Menu,
  Search,
  User,
  X,
} from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import { RESEARCH_PLATFORMS } from '../data/researchAndCampusData';
import { MainNavItem } from '../types';
import { useApp } from '../context/AppContext';
import { BrandEmblem } from './BrandEmblem';
import { buildFullSearchIndex, searchIndexItems } from '../utils/searchIndex';

/**
 * 1:1 复刻清华大学官网（tsinghua.edu.cn）通透渐变一体化悬浮页眉：
 * - 顶部 3px 铁大蓝品牌细线 + 首屏与下滑全程统一的烟灰深蓝至完全透明自然渐变融合（无顶部白边、无生硬底线）
 * - 左侧反白校院双徽标与书法校名；右侧上排为实用工具与站内检索，下排为单行 9 项主导航
 * - 悬停主栏目弹出清华同款居中极简白色竖排子栏目列表
 */
export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    lang,
    toggleLang,
    fontScale,
    cycleFontScale,
    setIsSsoModalOpen,
    user,
    logout,
    notices,
    downloads,
    leaders,
  } = useApp();

  const [activeDropdownId, setActiveDropdownId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sitemapOpen, setSitemapOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('overview');
  const [inlineQuery, setInlineQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const isEn = lang === 'en';
  const currentSection = location.pathname.split('/')[1] || '';
  const isSearchPage = location.pathname === '/search';

  useEffect(() => {
    setActiveDropdownId(null);
    setMobileOpen(false);
    setSitemapOpen(false);
    setSearchFocused(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdownId(null);
        setMobileOpen(false);
        setSitemapOpen(false);
        setSearchFocused(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openDropdown = (id: string) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdownId(id);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setActiveDropdownId(null);
    }, 130);
  };

  const fullIndex = useMemo(
    () => buildFullSearchIndex(notices, downloads, leaders),
    [notices, downloads, leaders]
  );

  const allQuickMatches = useMemo(() => {
    if (!inlineQuery.trim()) return [];
    return searchIndexItems(fullIndex, inlineQuery);
  }, [fullIndex, inlineQuery]);

  const quickResults = useMemo(() => allQuickMatches.slice(0, 7), [allQuickMatches]);

  const handleHeaderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = inlineQuery.trim();
    setSearchFocused(false);
    setSearchOpen(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  const renderDropdownList = (item: MainNavItem, isLast = false) => {
    if (activeDropdownId !== item.id) return null;
    const isRed = item.accent === 'red';
    return (
      <div
        onMouseEnter={() => openDropdown(item.id)}
        onMouseLeave={scheduleCloseDropdown}
        className={`absolute top-full z-[65] pt-1.5 ${
          isLast ? 'right-0' : 'left-1/2 -translate-x-1/2'
        }`}
      >
        <div
          className={`min-w-[168px] w-max bg-white border-t-[3px] shadow-[0_14px_34px_rgba(15,23,42,0.16)] py-3.5 px-2.5 mega-menu-enter ${
            isRed ? 'border-t-[#C83232]' : 'border-t-[#DF9A36]'
          }`}
        >
          <ul className="space-y-0.5">
            {item.children.map((sub) => {
              const isSubActive = location.pathname === sub.path;
              return (
                <li key={sub.id}>
                  <Link
                    to={sub.path}
                    onClick={() => setActiveDropdownId(null)}
                    className={`block px-5 py-2.5 text-center text-[15px] tracking-wide whitespace-nowrap transition-colors ${
                      isSubActive
                        ? isRed
                          ? 'bg-[#FDF4F4] text-[#A81D24] font-medium'
                          : 'bg-[#F3F6FC] text-[#14307A] font-medium'
                        : isRed
                        ? 'text-[#9B1C22] hover:bg-[#FDF4F4] hover:text-[#7A1218]'
                        : 'text-[#1E3C87] hover:bg-[#F3F6FC] hover:text-[#112763]'
                    }`}
                  >
                    {sub.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  };

  if (isSearchPage) {
    return null;
  }

  return (
    <>
      {/* =================================================================
          UNIFIED TSINGHUA-STYLE FIXED TRANSLUCENT GRADIENT HEADER
          从页面最顶端 y=0 到下滑全程保持统一透明渐变融合，彻底告别顶部白边
      ================================================================= */}
      {!mobileOpen && (
        <header
          aria-label="主导航页眉"
          onMouseLeave={scheduleCloseDropdown}
          className="fixed top-0 left-0 right-0 z-50 w-full"
        >
          {/* Top 3px STDU Royal Blue Hairline (呼应清华顶部品牌细线) */}
          <div
            aria-hidden="true"
            className="w-full h-[3px]"
            style={{
              background: 'linear-gradient(90deg, #17347A 0%, #2C55B5 50%, #17347A 100%)',
            }}
          />

          <div
            className="relative z-20 w-full"
            style={{
              background:
                'linear-gradient(180deg, rgba(12, 18, 32, 0.78) 0%, rgba(12, 18, 32, 0.56) 62%, rgba(12, 18, 32, 0.28) 100%)',
            }}
          >
            {/* Desktop Unified Translucent Header (1:1 Tsinghua Layout + Slanted Top-Right Sitemap Block) */}
            <div className="hidden xl:flex max-w-[1440px] mx-auto pl-6 pr-[100px] 2xl:pr-[116px] h-[96px] items-center justify-between gap-4">
              {/* Left: White Dual Emblems + Calligraphy Lockup */}
              <Link
                to="/"
                className="min-w-0 shrink-0 xl:-ml-1 2xl:-ml-4 drop-shadow-[0_1px_5px_rgba(0,0,0,0.45)] transition-transform"
              >
                <BrandEmblem size="md" inverted showSubtitles />
              </Link>

              {/* Right: Two Clean White Tiers */}
              <div className="flex flex-col items-end justify-center gap-2 min-w-0">
                {/* Top-right subtle utility links + English + Expandable Search */}
                <div className="relative z-30 flex items-center gap-3.5 text-[12px] text-white/90 [text-shadow:0_1px_2px_rgba(0,0,0,0.65)]">
                  <a
                    href="https://www.stdu.edu.cn"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {isEn ? 'STDU Home' : '石家庄铁道大学主页'}
                  </a>
                  <Link to="/mailbox" className="hover:text-white transition-colors">
                    {isEn ? 'Dean Mailbox' : '院长、书记信箱'}
                  </Link>
                  <button
                    type="button"
                    onClick={cycleFontScale}
                    title="无障碍字号切换"
                    className="hover:text-white transition-colors"
                  >
                    {fontScale === 'normal' ? 'A+' : fontScale === 'large' ? '大字' : '特大'}
                  </button>
                  {user ? (
                    <div className="inline-flex items-center gap-2">
                      <Link to="/portal" className="inline-flex items-center gap-1 text-[#F5DF7D] hover:text-white">
                        <User className="w-3.5 h-3.5" />
                        <span>{user.name}</span>
                      </Link>
                      {user.role === 'admin' && (
                        <Link to="/admin" className="text-white/80 hover:text-white underline underline-offset-2">
                          {isEn ? 'CMS' : '内容管理'}
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={logout}
                        title="退出登录"
                        className="text-white/70 hover:text-white"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsSsoModalOpen(true)}
                      className="hover:text-white transition-colors"
                    >
                      {isEn ? 'SSO Login' : '统一身份登录'}
                    </button>
                  )}

                  <span className="text-white/35">|</span>

                  <button
                    type="button"
                    onClick={toggleLang}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 opacity-90" />
                    <span>{isEn ? '中文' : 'English'}</span>
                  </button>

                  {/* Search Trigger / Inline Expandable Search with Live Suggestions */}
                  <div className="relative">
                    {searchOpen ? (
                      <form
                        onSubmit={handleHeaderSearch}
                        className="inline-flex items-center border-b border-white/75 pb-0.5"
                      >
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={inlineQuery}
                          onFocus={() => setSearchFocused(true)}
                          onBlur={() => {
                            window.setTimeout(() => {
                              setSearchFocused(false);
                              if (!inlineQuery.trim()) setSearchOpen(false);
                            }, 180);
                          }}
                          onChange={(e) => setInlineQuery(e.target.value)}
                          placeholder={isEn ? 'Search site...' : '站内检索...'}
                          className="w-[175px] bg-transparent text-[12.5px] text-white placeholder:text-white/65 focus:outline-none pr-1.5"
                        />
                        <button type="submit" aria-label="搜索" className="text-white hover:text-[#F5DF7D]">
                          <Search className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSearchOpen(true)}
                        aria-label="打开搜索"
                        title="站内检索"
                        className="hover:text-[#F5DF7D] transition-colors flex items-center"
                      >
                        <Search className="w-[17px] h-[17px]" />
                      </button>
                    )}

                    {/* Instant Search Suggestions Dropdown */}
                    {searchOpen && searchFocused && inlineQuery.trim() && (
                      <div className="absolute right-0 top-full mt-2.5 w-[420px] bg-white border border-[#DCDFE8] border-t-[3px] border-t-[#DF9A36] shadow-[0_16px_38px_rgba(15,23,42,0.22)] z-[80] divide-y divide-[#F2F3F7] text-left [text-shadow:none]">
                        {quickResults.length === 0 ? (
                          <div className="px-4 py-3.5 text-[13px] text-[#777777]">
                            {isEn
                              ? 'No direct matches. Press Enter for full search.'
                              : `未找到包含“${inlineQuery.trim()}”的内容，按回车打开全站检索尝试其他关键词。`}
                          </div>
                        ) : (
                          <>
                            {quickResults.map((r) => (
                              <button
                                key={r.id}
                                type="button"
                                onMouseDown={() => {
                                  navigate(r.path);
                                  setInlineQuery('');
                                  setSearchFocused(false);
                                  setSearchOpen(false);
                                }}
                                className="w-full text-left px-4 py-2.5 hover:bg-[#F4F6FB] flex items-start justify-between gap-3 transition-colors"
                              >
                                <div className="min-w-0">
                                  <div className="text-[13.5px] font-medium text-[#222222] truncate">
                                    <span className="text-[#243E8E] font-normal mr-1.5">[{r.category}]</span>
                                    {r.title}
                                  </div>
                                  <div className="text-[12px] text-[#888888] truncate mt-0.5">{r.subtitle}</div>
                                </div>
                                <span className="text-[#999999] shrink-0 text-xs mt-0.5">→</span>
                              </button>
                            ))}
                            <button
                              type="button"
                              onMouseDown={() => {
                                const q = inlineQuery.trim();
                                setSearchFocused(false);
                                setSearchOpen(false);
                                navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
                              }}
                              className="w-full px-4 py-2.5 bg-[#FAFBFD] hover:bg-[#EEF2FA] text-center text-[13px] font-medium text-[#243E8E] transition-colors"
                            >
                              查看“{inlineQuery.trim()}”的全部 {allQuickMatches.length} 条结果 →
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom-right crisp white single-row main navigation */}
                <nav aria-label="主导航" className="relative z-10 flex items-center gap-0.5">
                  <Link
                    to="/"
                    onMouseEnter={() => setActiveDropdownId(null)}
                    className={`px-2.5 py-1.5 whitespace-nowrap transition-colors [text-shadow:0_1px_3px_rgba(0,0,0,0.7)] ${
                      isEn ? 'text-[13.5px]' : 'text-[15.5px]'
                    } ${
                      location.pathname === '/'
                        ? 'text-[#F5DF7D] font-medium'
                        : 'text-white/95 hover:text-[#F5DF7D]'
                    }`}
                  >
                    {isEn ? 'Home' : '首页'}
                  </Link>

                  {MAIN_NAVIGATION.map((item, idx) => {
                    const isCurrent = currentSection === item.id;
                    const isOpen = activeDropdownId === item.id;
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => openDropdown(item.id)}
                        className="relative flex items-center"
                      >
                        <Link
                          to={item.path}
                          onFocus={() => openDropdown(item.id)}
                          aria-expanded={isOpen}
                          className={`px-2 2xl:px-2.5 py-1.5 inline-flex items-center gap-0.5 whitespace-nowrap transition-colors [text-shadow:0_1px_3px_rgba(0,0,0,0.7)] ${
                            isEn ? 'text-[13.5px]' : 'text-[15.5px]'
                          } ${
                            isCurrent || isOpen
                              ? 'text-[#F5DF7D] font-medium'
                              : 'text-white/95 hover:text-[#F5DF7D]'
                          }`}
                        >
                          <span>{isEn ? item.enLabel : item.label}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform opacity-75 ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </Link>
                        {renderDropdownList(item, idx === MAIN_NAVIGATION.length - 1)}
                      </div>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Tsinghua Iconic Top-Right Slanted Trapezoid Full-Site Sitemap Trigger (桌面端右上角斜切全站地图入口) */}
            <button
              type="button"
              onClick={() => {
                setActiveDropdownId(null);
                setSitemapOpen(true);
              }}
              aria-label="打开全站网站地图"
              title="全站网站地图"
              className="hidden xl:flex absolute top-0 right-0 h-[96px] w-[86px] 2xl:w-[96px] items-center justify-center pl-2 text-white hover:brightness-110 transition-all z-40 cursor-pointer"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 16% 100%)',
                background: 'linear-gradient(140deg, #2E5ED9 0%, #1F43A8 56%, #162E76 100%)',
              }}
            >
              <Menu className="w-6 h-6 stroke-[1.7]" />
            </button>

            {/* Mobile / Tablet Unified Translucent Bar */}
            <div className="flex xl:hidden max-w-[1440px] mx-auto px-3 sm:px-6 h-[64px] items-center justify-between gap-2">
              <Link to="/" className="min-w-0 shrink drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">
                <BrandEmblem size="sm" inverted showSubtitles />
              </Link>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="px-2.5 h-8 rounded-full border border-white/45 bg-black/15 text-xs text-white whitespace-nowrap"
                >
                  {isEn ? '中' : 'EN'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/search')}
                  aria-label="搜索"
                  className="w-8 h-8 border border-white/40 bg-black/15 flex items-center justify-center text-white"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-label="菜单"
                  className="w-8 h-8 border border-white/40 bg-black/15 flex items-center justify-center text-white"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Seamless bottom feather fade into 100% transparent (never intercepts clicks!) */}
          <div
            aria-hidden="true"
            className="relative z-10 w-full h-[26px] xl:h-[34px] pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(12, 18, 32, 0.28) 0%, rgba(12, 18, 32, 0.10) 48%, rgba(12, 18, 32, 0) 100%)',
            }}
          />
        </header>
      )}

      {/* =================================================================
          MOBILE / TABLET FULLSCREEN DRAWER
      ================================================================= */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-0 z-[70] bg-white flex flex-col">
          <div className="px-3 sm:px-6 h-[68px] border-b border-[#E7E7E7] flex items-center justify-between gap-2 shrink-0">
            <Link to="/" onClick={() => setMobileOpen(false)} className="min-w-0 shrink">
              <BrandEmblem showSubtitles />
            </Link>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                className="px-2.5 h-8 rounded-full border border-[#CCCCCC] text-xs text-[#444444] whitespace-nowrap"
              >
                {isEn ? '中' : 'EN'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/search');
                }}
                aria-label="搜索"
                className="w-8 h-8 border border-[#DCDCDC] flex items-center justify-center text-[#243E8E]"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="关闭菜单"
                className="w-8 h-8 border border-[#DCDCDC] flex items-center justify-center text-[#222222]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2 pb-24">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[#E7E7E7]">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 bg-[#243E8E] text-white text-sm"
              >
                <Home className="w-4 h-4" /> {isEn ? 'Home' : '学院首页'}
              </Link>
              <Link
                to="/mailbox"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 border border-[#D4D4D4] text-[#222222] text-sm"
              >
                {isEn ? 'Mailbox' : '院长书记信箱'}
              </Link>
            </div>
            {MAIN_NAVIGATION.map((nav) => {
              const expanded = mobileExpanded === nav.id;
              return (
                <div key={nav.id} className="border-b border-[#EEEEEE]">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : nav.id)}
                    className="w-full flex items-center justify-between py-3 text-left font-medium text-[15px] text-[#222222]"
                  >
                    <span>{isEn ? nav.enLabel : nav.label}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                  {expanded && (
                    <div className="pb-3 pl-2 grid grid-cols-2 gap-2">
                      {nav.children.map((sub) => (
                        <Link
                          key={sub.id}
                          to={sub.path}
                          onClick={() => setMobileOpen(false)}
                          className="px-2.5 py-2 text-[14px] text-[#555555] hover:text-[#243E8E] bg-[#FAFBFD] border-l-2 border-[#D8DFEE]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Mobile Utility Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-3 text-xs text-[#666666]">
              {user ? (
                <>
                  <Link to="/portal" onClick={() => setMobileOpen(false)} className="text-[#243E8E] font-medium">
                    {user.name}
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setMobileOpen(false)} className="underline">
                      内容管理
                    </Link>
                  )}
                  <button type="button" onClick={logout}>退出登录</button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setIsSsoModalOpen(true);
                  }}
                  className="text-[#243E8E] font-medium"
                >
                  统一身份登录
                </button>
              )}
              <span>|</span>
              <button type="button" onClick={cycleFontScale}>
                字号：{fontScale === 'normal' ? '标准' : fontScale === 'large' ? '大字' : '特大'}
              </button>
              <span>|</span>
              <Link to="/sitemap" onClick={() => setMobileOpen(false)}>网站地图</Link>
              <span>|</span>
              <a href="https://www.stdu.edu.cn" target="_blank" rel="noreferrer">
                学校主页 ↗
              </a>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          TSINGHUA-STYLE FULLSCREEN SITEMAP OVERLAY (点击右上角斜切入口一键呼出全站地图)
      ================================================================= */}
      {sitemapOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="全站网站地图"
          className="fixed inset-0 z-[80] overflow-y-auto text-white mega-menu-enter"
          style={{
            background:
              'linear-gradient(160deg, rgba(14, 28, 68, 0.97) 0%, rgba(18, 40, 96, 0.96) 55%, rgba(12, 24, 58, 0.98) 100%)',
          }}
        >
          {/* Top Bar */}
          <div className="border-b border-white/15">
            <div className="max-w-[1320px] mx-auto px-6 h-[92px] flex items-center justify-between gap-4">
              <Link to="/" onClick={() => setSitemapOpen(false)} className="shrink-0">
                <BrandEmblem size="md" inverted showSubtitles />
              </Link>

              <div className="flex items-center gap-6">
                <Link
                  to="/sitemap"
                  onClick={() => setSitemapOpen(false)}
                  className="text-[13.5px] text-white/80 hover:text-[#F5DF7D] transition-colors"
                >
                  独立网站地图页 →
                </Link>
                <button
                  type="button"
                  onClick={() => setSitemapOpen(false)}
                  aria-label="关闭全站网站地图"
                  className="w-11 h-11 border border-white/30 hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Main 8-Section × 36-Subpage Matrix */}
          <div className="max-w-[1320px] mx-auto px-6 py-12 space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
              {MAIN_NAVIGATION.map((nav, idx) => (
                <div
                  key={nav.id}
                  className={`border-t-2 pt-4 ${
                    nav.accent === 'red' ? 'border-[#E05252]' : 'border-[#DF9A36]'
                  }`}
                >
                  <Link
                    to={nav.path}
                    onClick={() => setSitemapOpen(false)}
                    className="inline-flex items-baseline gap-2 text-[19px] font-normal text-white hover:text-[#F5DF7D] transition-colors mb-4"
                  >
                    <span className="font-num text-[14px] text-white/50">0{idx + 1}</span>
                    <span>{nav.label}</span>
                  </Link>
                  <ul className="space-y-2.5">
                    {nav.children.map((sub) => (
                      <li key={sub.id}>
                        <Link
                          to={sub.path}
                          onClick={() => setSitemapOpen(false)}
                          className="block text-[14.5px] text-white/80 hover:text-[#F5DF7D] hover:translate-x-1 transition-all"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Quick Platforms & Campus Services Row */}
            <div className="pt-8 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-3.5">
                <div className="text-[13.5px] text-[#F5DF7D]">五大省部级科研平台专题页</div>
                <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-[14px]">
                  {RESEARCH_PLATFORMS.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/research/platforms/${p.slug}`}
                      onClick={() => setSitemapOpen(false)}
                      className="text-white/80 hover:text-white hover:underline"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-3.5 lg:border-l lg:border-white/15 lg:pl-8">
                <div className="text-[13.5px] text-[#F5DF7D]">快捷通道</div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
                  <Link to="/" onClick={() => setSitemapOpen(false)} className="text-white/85 hover:text-white hover:underline">
                    学院首页
                  </Link>
                  <Link to="/search" onClick={() => setSitemapOpen(false)} className="text-white/85 hover:text-white hover:underline">
                    站内检索
                  </Link>
                  <Link to="/mailbox" onClick={() => setSitemapOpen(false)} className="text-white/85 hover:text-white hover:underline">
                    院长、书记信箱
                  </Link>
                  <Link to="/disclosure/downloads" onClick={() => setSitemapOpen(false)} className="text-white/85 hover:text-white hover:underline">
                    下载中心
                  </Link>
                  <a
                    href="https://my.stdu.edu.cn"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/85 hover:text-white hover:underline"
                  >
                    学校信息门户 ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
