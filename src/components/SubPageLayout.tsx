import React from 'react';
import { Link } from 'react-router-dom';
import { MainNavItem } from '../types';

interface SubPageLayoutProps {
  section: MainNavItem;
  activeSubId: string;
  customTitle?: string;
  customBreadcrumb?: string;
  customSubtitle?: string;
  children: React.ReactNode;
}

const SECTION_BANNERS: Record<string, string> = {
  overview: './images/stdu-modern-tower.jpg',
  faculty: './images/stdu-longshan-sunset.jpg',
  education: './images/stdu-longshan-building.jpg',
  research: './images/stdu-modern-tower.jpg',
  party: './images/stdu-longshan-building.jpg',
  student: './images/stdu-longshan-sunset.jpg',
  notices: './images/stdu-modern-tower.jpg',
  disclosure: './images/stdu-longshan-building.jpg',
};

/**
 * 1:1 复刻清华大学官网（www.tsinghua.edu.cn）内页通用框架：
 * - 顶部全幅实景校园摄影通栏（无缝延展至 y=0 融入透明页眉）+ 柔和深蓝/党建红渐变遮罩 + 左下角面包屑与大号标题
 * - 通栏下方极简白色单行二级导航条（底部蓝色/党建红细线激活指示，手机端可顺滑横滑）
 * - 居中大留白报刊级正文画布（max-w-[1240px]），彻底摒弃臃肿侧栏盒与堆砌阴影卡片
 */
export const SubPageLayout: React.FC<SubPageLayoutProps> = ({
  section,
  activeSubId,
  customTitle,
  customBreadcrumb,
  customSubtitle,
  children,
}) => {
  const activeSub = section.children.find((c) => c.id === activeSubId) || section.children[0];
  const isRed = section.accent === 'red';
  const bannerImg = SECTION_BANNERS[section.id] || './images/stdu-modern-tower.jpg';

  return (
    <div className="min-h-[78vh] bg-white text-[#222222]">
      {/* =================================================================
          1. FULL-BLEED CAMPUS PHOTO BANNER (从 y=0 铺满，无缝承接透明悬浮顶栏)
      ================================================================= */}
      <section className="relative w-full h-[270px] sm:h-[340px] xl:h-[400px] overflow-hidden bg-[#13224B] select-none">
        <img
          src={bannerImg}
          alt={section.label}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: isRed
              ? 'linear-gradient(180deg, rgba(84,14,20,0.62) 0%, rgba(112,18,24,0.48) 46%, rgba(64,10,14,0.84) 100%)'
              : 'linear-gradient(180deg, rgba(12,20,42,0.56) 0%, rgba(16,28,58,0.36) 46%, rgba(12,22,48,0.82) 100%)',
          }}
        />

        <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 sm:px-6 pb-8 sm:pb-12 pt-[88px] xl:pt-[124px] flex flex-col justify-end text-white">
          <nav
            aria-label="面包屑导航"
            className="flex flex-wrap items-center gap-2 text-[12.5px] sm:text-[13.5px] text-white/75 mb-3"
          >
            <Link to="/" className="hover:text-white transition-colors">
              首页
            </Link>
            <span className="opacity-50">/</span>
            <Link to={section.path} className="hover:text-white transition-colors">
              {section.label}
            </Link>
            <span className="opacity-50">/</span>
            <span className="text-white">{customBreadcrumb || activeSub?.label}</span>
          </nav>

          <h1 className="text-[28px] sm:text-[40px] font-normal tracking-wide leading-tight">
            {customTitle || activeSub?.label}
          </h1>
          <span
            className={`block w-11 h-[3px] mt-3.5 mb-3 ${
              isRed ? 'bg-[#E5B85C]' : 'bg-[#DF9A36]'
            }`}
          />
          <p className="text-[13.5px] sm:text-[15px] text-white/85 max-w-3xl leading-relaxed line-clamp-2">
            {customSubtitle || activeSub?.description || section.description}
          </p>
        </div>
      </section>

      {/* =================================================================
          2. TSINGHUA-STYLE HORIZONTAL WHITE SUB-NAV BAR (双端统一清晰导航条)
      ================================================================= */}
      <div className="bg-white border-b border-[#E5E8F0] sticky top-[67px] xl:top-[99px] z-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <nav
            aria-label={`${section.label}二级导航`}
            className="flex items-center gap-6 sm:gap-9 overflow-x-auto"
          >
            {section.children.map((sub) => {
              const active = sub.id === activeSubId;
              return (
                <Link
                  key={sub.id}
                  to={sub.path}
                  className={`relative py-3.5 sm:py-4 text-[14.5px] sm:text-[15.5px] whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? isRed
                        ? 'text-[#A81D24] font-medium'
                        : 'text-[#1E3C87] font-medium'
                      : 'text-[#555555] hover:text-[#1E3C87]'
                  }`}
                >
                  {sub.label}
                  {active && (
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[2.5px] ${
                        isRed ? 'bg-[#A81D24]' : 'bg-[#1E3C87]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* =================================================================
          3. SPACIOUS CENTERED EDITORIAL CONTENT CANVAS
      ================================================================= */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {children}
      </div>
    </div>
  );
};
