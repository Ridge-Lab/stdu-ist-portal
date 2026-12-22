import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  COOPERATION_PARTNERS,
  PARTY_DATA,
  RESEARCH_PLATFORMS,
  STUDENT_DATA,
} from '../data/researchAndCampusData';

/**
 * 精简大气的清华计算机系（cs.tsinghua.edu.cn）风格官网首页：
 * - 移除冗长的专业表格数据区块（归位至“人才培养”独立栏目，首页更精干高效）
 * - 全站支持右上角 English / 中文 实时切换
 * - 真实校训“慎思明辨 · 知行合一” + 真实学院竞赛/讲座实拍图
 */
const HERO_SLIDES = [
  {
    id: 'flash-1',
    titleZh: '信息科学与技术学院 · 建系四十载薪火相传',
    titleEn: 'School of Information Science and Technology — 40 Years (1986–2026)',
    subZh: '石家庄铁道大学 · 立足轨道交通信息化、人工智能与网络安全前沿',
    subEn: 'Shijiazhuang Tiedao University · Railway IT, AI & Cybersecurity Innovation',
    image: './images/stdu-modern-tower.jpg',
    path: '/overview/intro',
  },
  {
    id: 'flash-2',
    titleZh: '龙山暮色映初心 · 智构新页数启信息学院新篇章',
    titleEn: 'Longshan Campus at Sunset · Empowering Next-Generation Information Disciplines',
    subZh: '石家庄铁道大学龙山校区 · 本硕贯通培养新时代信息技术拔尖人才',
    subEn: 'Longshan Campus, Shijiazhuang Tiedao University',
    image: './images/stdu-longshan-sunset.jpg',
    path: '/education/undergraduate',
  },
  {
    id: 'flash-3',
    titleZh: '信息学子出征 2026 睿抗机器人开发者大赛全国总决赛',
    titleEn: 'SIST Students Excel at 2026 RAICOM National Robotics Finals',
    subZh: '以赛促学，产教融合，展现信息学子昂扬风貌',
    subEn: 'Innovation-Driven Engineering Education & National Competition Excellence',
    image: './images/real-raicom-flag.jpg',
    path: '/notices/detail/notice-raicom-2026',
  },
  {
    id: 'flash-4',
    titleZh: '智能感知与信息融合 · 信息赋能多学科交叉学术论坛',
    titleEn: 'Intelligent Sensing & Information Fusion — Interdisciplinary Academic Forum',
    subZh: '聚焦数字孪生、智能监测云平台与电磁信息处理前沿研究',
    subEn: 'Digital Twin, Intelligent Cloud Platforms & Electromagnetic Information Processing',
    image: './images/stdu-sist-digital-twin.jpg',
    path: '/notices/detail/notice-digital-twin-forum',
  },
];

const HEADLINE_SLIDES = [
  {
    id: 'hl-1',
    title: '“智启校园新纪元”AI 智能体赋能智慧学习与校园创新专题报告会举行',
    date: '2026.11.26',
    summary:
      '行业人工智能专家走进信息学院课堂，深入交流大模型与智能体技术在高校学习与工程研发中的前沿实践。',
    image: './images/real-ai-lecture.jpg',
    path: '/notices/detail/notice-ai-lecture-2026',
  },
  {
    id: 'hl-2',
    title: '“智构新页 数启风华”信息科学与技术学院网页设计大赛迎来决赛答辩',
    date: '2026.12.18',
    summary:
      '立足学院官方网站建设真实需求，引导本科生与研究生深耕信息架构、交互体验与前端工程规范。',
    image: './images/real-prog-contest.jpg',
    path: '/notices/detail/notice-20261220-01',
  },
  {
    id: 'hl-3',
    title: '学院依托五大省部级科研教学平台，近五年科研经费突破 8000 余万元',
    date: '2026.12.10',
    summary:
      '围绕轨道交通电磁环境效应、人工智能与特色化网络安全攻关，深度服务交通强国与数字中国战略。',
    image: './images/stdu-sist-em-lab-forum.jpg',
    path: '/research/achievements',
  },
];

export const HomePage: React.FC = () => {
  const { notices, lang } = useApp();
  const isEn = lang === 'en';

  const [heroIdx, setHeroIdx] = useState(0);
  const [headlineIdx, setHeadlineIdx] = useState(0);
  const [activePlatformIdx, setActivePlatformIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setHeroIdx((p) => (p + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(t);
  }, []);

  const currentHero = HERO_SLIDES[heroIdx];
  const currentHeadline = HEADLINE_SLIDES[headlineIdx];
  const activePlatform = RESEARCH_PLATFORMS[activePlatformIdx] || RESEARCH_PLATFORMS[0];

  const leftNotices = useMemo(
    () =>
      notices
        .filter((n) => n.section === 'college')
        .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.date.localeCompare(a.date))
        .slice(0, 5),
    [notices]
  );

  const publicityItems = useMemo(
    () => notices.filter((n) => n.section === 'publicity').slice(0, 3),
    [notices]
  );

  const eventItems = useMemo(
    () => notices.filter((n) => n.section === 'events').slice(0, 3),
    [notices]
  );

  return (
    <div className="bg-white text-[#222222]">
      {/* =================================================================
          1. BANNER: 与半透明主导航无缝融合的宽幅焦点摄影轮播 + 双向高铁动车组切换器
      ================================================================= */}
      <section className="relative w-full h-[440px] sm:h-[580px] lg:h-[690px] bg-[#162859] overflow-hidden select-none">
        {HERO_SLIDES.map((s, idx) => (
          <img
            key={s.id}
            src={s.image}
            alt={s.titleZh}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              idx === heroIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Subtle top & bottom gradient scrims so translucent nav bar & bottom captions stay razor-sharp */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,27,64,0.34) 0%, rgba(14,27,64,0.04) 22%, rgba(0,0,0,0.08) 58%, rgba(0,0,0,0.74) 100%)',
          }}
        />

        {/* Subtle Left/Right Controls */}
        <button
          type="button"
          onClick={() => setHeroIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="上一张"
          className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/25 hover:bg-[#243E8E]/90 text-white items-center justify-center transition-colors border border-white/25"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setHeroIdx((p) => (p + 1) % HERO_SLIDES.length)}
          aria-label="下一张"
          className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/25 hover:bg-[#243E8E]/90 text-white items-center justify-center transition-colors border border-white/25"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Caption Bar + High-Speed Train Carousel Switcher */}
        <div className="absolute bottom-0 inset-x-0">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 pb-9 sm:pb-11 flex flex-col md:flex-row md:items-end justify-between gap-5">
            <Link to={currentHero.path} className="group max-w-3xl">
              <div className="w-10 h-[3px] bg-[#E2CA5B] mb-3" />
              <h1 className="text-xl sm:text-[30px] font-normal text-white leading-[1.38] tracking-wide group-hover:text-[#F5DF7D] transition-colors">
                {isEn ? currentHero.titleEn : currentHero.titleZh}
              </h1>
              <p className="text-[13.5px] text-white/85 mt-2 tracking-wide">
                {isEn ? currentHero.subEn : currentHero.subZh}
              </p>
            </Link>

            {/* 铁大专属：双向复兴号高铁造型焦点图切换器（两端流线车头 + 中间车厢 + 铁轨） */}
            <div
              className="flex flex-col items-center shrink-0 self-start md:self-end scale-[0.88] origin-left sm:scale-100"
              role="tablist"
              aria-label="焦点图高铁编组切换"
            >
              <div className="flex items-end gap-[3px]">
                {HERO_SLIDES.map((s, idx) => {
                  const isActive = idx === heroIdx;
                  const isLeftHead = idx === 0;
                  const isRightHead = idx === HERO_SLIDES.length - 1;
                  const bodyFill = isActive ? '#F0D56A' : 'rgba(255,255,255,0.52)';
                  const windowFill = isActive ? '#162859' : 'rgba(15,28,66,0.58)';
                  const stripeFill = isActive ? '#C8342B' : 'rgba(255,255,255,0.75)';

                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`焦点图 ${idx + 1}：${s.titleZh}`}
                      title={`切换至第 ${idx + 1} 张：${s.titleZh}`}
                      onClick={() => setHeroIdx(idx)}
                      className={`group/car relative p-0 bg-transparent border-0 cursor-pointer transition-all duration-300 focus:outline-none ${
                        isActive
                          ? 'scale-[1.06] drop-shadow-[0_0_8px_rgba(240,213,106,0.75)]'
                          : 'opacity-85 hover:opacity-100 hover:-translate-y-[1px]'
                      }`}
                    >
                      {isLeftHead ? (
                        /* 左端流线型高铁车头 */
                        <svg width="56" height="20" viewBox="0 0 56 20" fill="none" aria-hidden="true">
                          <path
                            d="M2.5 15.5 C5 9.5, 13 4.5, 25 4 L54.5 4 C55.3 4, 55.5 4.5, 55.5 5.2 L55.5 16 C55.5 16.6, 55 17, 54.4 17 L4 17 C2.2 17, 1.8 16.4, 2.5 15.5 Z"
                            fill={bodyFill}
                            className="transition-colors duration-300 group-hover/car:fill-[#F7E38D]"
                          />
                          {/* 驾驶室流线风挡窗 */}
                          <path
                            d="M11.5 10.2 C14.5 7.4, 18.5 6.4, 23 6.4 L24.5 10.2 Z"
                            fill={windowFill}
                          />
                          {/* 客室车窗 */}
                          <rect x="27.5" y="6.8" width="6.5" height="3.4" rx="0.8" fill={windowFill} />
                          <rect x="36" y="6.8" width="6.5" height="3.4" rx="0.8" fill={windowFill} />
                          <rect x="44.5" y="6.8" width="6.5" height="3.4" rx="0.8" fill={windowFill} />
                          {/* 复兴号红金腰线 */}
                          <path d="M5.5 13.4 L55 13.4" stroke={stripeFill} strokeWidth="1.2" />
                        </svg>
                      ) : isRightHead ? (
                        /* 右端流线型高铁车头（镜像对称） */
                        <svg width="56" height="20" viewBox="0 0 56 20" fill="none" aria-hidden="true">
                          <path
                            d="M53.5 15.5 C51 9.5, 43 4.5, 31 4 L1.5 4 C0.7 4, 0.5 4.5, 0.5 5.2 L0.5 16 C0.5 16.6, 1 17, 1.6 17 L52 17 C53.8 17, 54.2 16.4, 53.5 15.5 Z"
                            fill={bodyFill}
                            className="transition-colors duration-300 group-hover/car:fill-[#F7E38D]"
                          />
                          {/* 客室车窗 */}
                          <rect x="5" y="6.8" width="6.5" height="3.4" rx="0.8" fill={windowFill} />
                          <rect x="13.5" y="6.8" width="6.5" height="3.4" rx="0.8" fill={windowFill} />
                          <rect x="22" y="6.8" width="6.5" height="3.4" rx="0.8" fill={windowFill} />
                          {/* 驾驶室流线风挡窗 */}
                          <path
                            d="M44.5 10.2 C41.5 7.4, 37.5 6.4, 33 6.4 L31.5 10.2 Z"
                            fill={windowFill}
                          />
                          {/* 复兴号红金腰线 */}
                          <path d="M1 13.4 L50.5 13.4" stroke={stripeFill} strokeWidth="1.2" />
                        </svg>
                      ) : (
                        /* 中间高铁车厢 */
                        <svg width="48" height="20" viewBox="0 0 48 20" fill="none" aria-hidden="true">
                          <rect
                            x="0.5"
                            y="4"
                            width="47"
                            height="13"
                            rx="1.2"
                            fill={bodyFill}
                            className="transition-colors duration-300 group-hover/car:fill-[#F7E38D]"
                          />
                          {/* 四扇等距动车客室窗 */}
                          <rect x="4" y="6.8" width="7.5" height="3.4" rx="0.8" fill={windowFill} />
                          <rect x="14.5" y="6.8" width="7.5" height="3.4" rx="0.8" fill={windowFill} />
                          <rect x="25.5" y="6.8" width="7.5" height="3.4" rx="0.8" fill={windowFill} />
                          <rect x="36" y="6.8" width="7.5" height="3.4" rx="0.8" fill={windowFill} />
                          {/* 贯通腰线 */}
                          <path d="M1 13.4 L47 13.4" stroke={stripeFill} strokeWidth="1.2" />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>
              {/* 底部精简钢轨线 */}
              <div className="w-[232px] h-[1.5px] mt-[2px] bg-gradient-to-r from-transparent via-white/55 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. NEWS & NOTICES: 清华经典无边框三栏报刊格局（通知 / 叠层头条 / 专题公示）
      ================================================================= */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Col-1: 通知公告 */}
          <div className="lg:col-span-3">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="text-[23px] font-normal text-[#222222]">
                  {isEn ? 'Announcements' : '通知公告'}
                </h2>
                <span className="block w-11 h-[3px] bg-[#243E8E] mt-2.5" />
              </div>
              <Link to="/notices/college" className="text-xs text-[#929292] hover:text-[#243E8E] pb-1">
                {isEn ? 'More >' : '更多 >'}
              </Link>
            </div>

            <ul className="divide-y divide-[#E7E7E7]">
              {leftNotices.map((n) => (
                <li key={n.id} className="py-4 first:pt-0">
                  <Link to={`/notices/detail/${n.id}`} className="group block">
                    <h3 className="text-[14.5px] font-normal text-[#222222] group-hover:text-[#243E8E] leading-[1.65] line-clamp-2 transition-colors">
                      {n.title}
                    </h3>
                    <div className="text-[12px] text-[#929292] mt-1.5">{n.date.replace(/-/g, '.')}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Col-2: 头条新闻（清华经典纯白叠层标题卡） */}
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="text-[23px] font-normal text-[#222222]">
                  {isEn ? 'College Headlines' : '头条新闻'}
                </h2>
                <span className="block w-11 h-[3px] bg-[#243E8E] mt-2.5" />
              </div>
              <div className="flex items-center gap-2 pb-1">
                <button
                  type="button"
                  onClick={() => setHeadlineIdx((p) => (p - 1 + HEADLINE_SLIDES.length) % HEADLINE_SLIDES.length)}
                  aria-label="上一条头条"
                  className="w-7 h-7 border border-[#DCDCDC] hover:border-[#243E8E] hover:text-[#243E8E] flex items-center justify-center text-[#666666] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-[#929292] px-1">
                  0{headlineIdx + 1} / 0{HEADLINE_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setHeadlineIdx((p) => (p + 1) % HEADLINE_SLIDES.length)}
                  aria-label="下一条头条"
                  className="w-7 h-7 border border-[#DCDCDC] hover:border-[#243E8E] hover:text-[#243E8E] flex items-center justify-center text-[#666666] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <Link to={currentHeadline.path} className="group block">
              <div className="overflow-hidden bg-[#F5F5F5] aspect-[16/10]">
                <img
                  src={currentHeadline.image}
                  alt={currentHeadline.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="relative z-10 -mt-12 mx-5 sm:mx-8 bg-white px-6 sm:px-7 pt-6 pb-3 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                <div className="text-[12px] text-[#929292] mb-2">{currentHeadline.date}</div>
                <h3 className="text-[19px] sm:text-[21px] font-normal text-[#222222] group-hover:text-[#243E8E] leading-[1.45] transition-colors">
                  {currentHeadline.title}
                </h3>
                <p className="text-[13.5px] text-[#666666] mt-3 leading-[1.8]">
                  {currentHeadline.summary}
                </p>
              </div>
            </Link>
          </div>

          {/* Right Col-3: 专题与公示 */}
          <div className="lg:col-span-3">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="text-[23px] font-normal text-[#222222]">
                  {isEn ? 'Highlights & Publicity' : '专题与公示'}
                </h2>
                <span className="block w-11 h-[3px] bg-[#243E8E] mt-2.5" />
              </div>
              <Link to="/notices/publicity" className="text-xs text-[#929292] hover:text-[#243E8E] pb-1">
                {isEn ? 'More >' : '更多 >'}
              </Link>
            </div>

            <div className="space-y-6">
              <Link to="/student/alumni" className="group block">
                <div className="overflow-hidden bg-[#F5F5F5] aspect-[16/10] mb-3">
                  <img
                    src="./images/real-raicom-flag.jpg"
                    alt="优秀学子与校友鸣谢"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <h3 className="text-[14.5px] font-normal text-[#222222] group-hover:text-[#243E8E] leading-[1.6]">
                  “王复员校友奖学金”捐赠鸣谢与优秀学子风采
                </h3>
              </Link>

              <ul className="divide-y divide-[#E7E7E7] border-t border-[#E7E7E7]">
                {publicityItems.map((pub) => (
                  <li key={pub.id} className="py-3.5">
                    <Link to={`/notices/detail/${pub.id}`} className="group block">
                      <h3 className="text-[14px] font-normal text-[#333333] group-hover:text-[#243E8E] leading-[1.6] line-clamp-2">
                        {pub.title}
                      </h3>
                      <div className="text-[12px] text-[#929292] mt-1">{pub.date.replace(/-/g, '.')}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. EVENTS: 左偏 #F2F3F9 学术报告与会议预告带
      ================================================================= */}
      <section className="relative py-16 sm:py-18 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 right-0 lg:right-[7%] bg-[#F2F3F9]"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-[30px] sm:text-[32px] font-normal text-[#000000]">
                {isEn ? 'Academic Seminars & Events' : '学术与会议'}
              </h2>
              <span className="thu-title-bar mt-3" />
            </div>
            <Link to="/notices/events" className="text-sm text-[#666666] hover:text-[#243E8E] pb-1">
              {isEn ? 'All Events >' : '查看更多 >'}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {eventItems.map((ev) => (
              <Link
                key={ev.id}
                to={`/notices/detail/${ev.id}`}
                className="group bg-white p-7 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-shadow flex flex-col justify-between min-h-[220px] border-b-2 border-transparent hover:border-[#243E8E]"
              >
                <div>
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="font-num text-[42px] font-normal text-[#243E8E] leading-none">
                      {ev.date.slice(8, 10)}
                    </span>
                    <span className="text-[13px] text-[#929292]">
                      {ev.date.slice(0, 4)}年{ev.date.slice(5, 7)}月
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-normal text-[#222222] group-hover:text-[#243E8E] leading-[1.65] transition-colors">
                    {ev.title}
                  </h3>
                </div>
                <div className="pt-4 mt-4 border-t border-[#F0F0F0] text-[12.5px] text-[#929292] space-y-1">
                  <div className="truncate">{ev.eventTime || ev.date}</div>
                  <div className="truncate">{ev.location || '信息学院学术报告厅'}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. RESEARCH: 清华经典纯白左表 + 右侧全幅实验室科研展示
      ================================================================= */}
      <section className="bg-white py-18 sm:py-22 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <h2 className="text-[30px] sm:text-[32px] font-normal text-[#000000]">
                  {isEn ? 'Research Platforms' : '科学研究'}
                </h2>
                <span className="thu-title-bar mt-3" />
                <p className="text-[14px] text-[#929292] leading-[1.9] mt-5 mb-7">
                  {isEn
                    ? 'Over 300 national, provincial and railway-sector research projects with 80M+ RMB funding in the past five years.'
                    : '近五年主持国家级、省部级及铁路行业科研项目 300 余项，科研经费 8000 余万元，依托五大省部级科研教学平台服务交通强国与数字中国。'}
                </p>
              </div>

              <ul className="border-t border-[#E7E7E7]">
                {RESEARCH_PLATFORMS.map((plat, idx) => {
                  const isActive = idx === activePlatformIdx;
                  return (
                    <li
                      key={plat.slug}
                      onMouseEnter={() => setActivePlatformIdx(idx)}
                      className="border-b border-[#E7E7E7]"
                    >
                      <Link
                        to={`/research/platforms/${plat.slug}`}
                        className={`flex items-center justify-between py-4 pr-2 transition-all border-l-[3px] ${
                          isActive
                            ? 'border-[#243E8E] pl-4 text-[#243E8E]'
                            : 'border-transparent pl-0 text-[#333333] hover:text-[#243E8E]'
                        }`}
                      >
                        <span className="text-[14.5px] leading-snug pr-3">{plat.name}</span>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isActive ? 'text-[#243E8E] translate-x-0.5' : 'text-[#CCCCCC]'
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-8 lg:-mr-8">
              <Link
                to={`/research/platforms/${activePlatform.slug}`}
                className="group relative block overflow-hidden bg-[#F5F5F5] aspect-[16/10]"
              >
                <img
                  src={activePlatform.image}
                  alt={activePlatform.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 text-white">
                  <div className="text-xs text-[#E2CA5B] tracking-widest mb-2">
                    {activePlatform.level}
                  </div>
                  <h3 className="text-xl sm:text-[26px] font-normal leading-snug">
                    {activePlatform.name}
                  </h3>
                  <p className="text-sm text-white/80 mt-2.5 max-w-2xl leading-relaxed">
                    {activePlatform.tagline}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#E2CA5B] group-hover:translate-x-1 transition-transform">
                    <span>{isEn ? 'Explore Platform Details' : '进入平台详情页'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. CAMPUS & PARTY: 精干不对称双栏（学子校友鸣谢 × 党建与校企共建）
      ================================================================= */}
      <section className="bg-[#FAFBFD] border-t border-[#EEEEEE] py-16 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 6 cols: Students & Wang Fuyuan Alumni Scholarship */}
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="text-[24px] font-normal text-[#222222]">
                  {isEn ? 'Students & Alumni' : '学子风采与校友鸣谢'}
                </h2>
                <span className="block w-12 h-[3px] bg-[#243E8E] mt-2.5" />
              </div>
              <Link to="/student/alumni" className="text-xs text-[#929292] hover:text-[#243E8E] pb-1">
                {isEn ? 'More >' : '查看更多 >'}
              </Link>
            </div>

            <div className="overflow-hidden bg-[#F5F5F5] aspect-[16/10] mb-5">
              <img
                src="./images/real-prog-contest.jpg"
                alt="石家庄铁道大学信息学院学子程序设计竞赛实景"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-[18px] font-normal text-[#222222] leading-snug">
              “{STUDENT_DATA.alumni.scholarship.name}”捐赠鸣谢与学子成长支持
            </h3>
            <p className="text-[14px] text-[#666666] leading-[1.85] mt-2.5">
              {STUDENT_DATA.alumni.scholarship.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-6 text-[13px] text-[#243E8E]">
              <Link to="/student/career" className="hover:underline">就业服务 →</Link>
              <Link to="/student/scholars" className="hover:underline">优秀学子 →</Link>
              <Link to="/student/alumni" className="hover:underline">校友捐赠鸣谢 →</Link>
            </div>
          </div>

          {/* Right 6 cols: Party Building + Cooperation Partners */}
          <div className="lg:col-span-6 space-y-11">
            <div>
              <div className="flex items-end justify-between mb-5">
                <div>
                  <h2 className="text-[24px] font-normal text-[#222222]">
                    {isEn ? 'Party Building' : '党建工作'}
                  </h2>
                  <span className="block w-12 h-[3px] bg-[#B81D24] mt-2.5" />
                </div>
                <Link to="/party/committee" className="text-xs text-[#929292] hover:text-[#B81D24] pb-1">
                  {isEn ? 'More >' : '进入专栏 >'}
                </Link>
              </div>
              <ul className="divide-y divide-[#E7E7E7]">
                {PARTY_DATA.activities.map((a) => (
                  <li key={a.title} className="py-3.5 first:pt-0 flex items-baseline justify-between gap-4">
                    <Link
                      to="/party/activities"
                      className="text-[14.5px] text-[#222222] hover:text-[#B81D24] truncate transition-colors"
                    >
                      {a.title}
                    </Link>
                    <span className="text-[12px] text-[#929292] shrink-0">{a.date.replace(/-/g, '.')}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-6 text-[13px] text-[#B81D24]">
                <Link to="/party/study" className="hover:underline">理论学习</Link>
                <Link to="/party/branches" className="hover:underline">支部设置</Link>
                <Link to="/party/development" className="hover:underline">党员发展流程与公示 →</Link>
              </div>
            </div>

            <div className="pt-8 border-t border-[#E7E7E7]">
              <div className="flex items-end justify-between mb-5">
                <div>
                  <h2 className="text-[23px] font-normal text-[#222222]">
                    {isEn ? 'Industry & University Cooperation' : '校企与校际合作共建'}
                  </h2>
                  <span className="block w-12 h-[3px] bg-[#243E8E] mt-2.5" />
                </div>
                <Link to="/research/cooperation" className="text-xs text-[#929292] hover:text-[#243E8E] pb-1">
                  {isEn ? 'Details >' : '查看详情 >'}
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {COOPERATION_PARTNERS.map((p) => (
                  <div key={p.name} className="border-l-2 border-[#E7E7E7] pl-3.5 hover:border-[#243E8E] transition-colors">
                    <div className="text-[14.5px] font-medium text-[#222222]">{p.name}</div>
                    <div className="text-[12.5px] text-[#929292] mt-1">{p.highlight}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
