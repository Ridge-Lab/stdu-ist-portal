import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { KEY_EXTERNAL_LINKS, MAIN_NAVIGATION } from '../data/navigation';
import { RESEARCH_PLATFORMS } from '../data/researchAndCampusData';

export const SitemapPage: React.FC = () => {
  return (
    <div className="min-h-[78vh] bg-white text-[#222222]">
      {/* Full-Bleed Photo Banner matching Tsinghua inner pages */}
      <section className="relative w-full h-[260px] sm:h-[320px] xl:h-[360px] overflow-hidden bg-[#13224B]">
        <img
          src="./images/stdu-modern-tower.jpg"
          alt="全站网站地图"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,20,42,0.58) 0%, rgba(16,28,58,0.40) 48%, rgba(12,22,48,0.84) 100%)',
          }}
        />
        <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 sm:px-6 pb-8 sm:pb-11 pt-[88px] xl:pt-[124px] flex flex-col justify-end text-white">
          <nav className="flex items-center gap-2 text-[13px] text-white/75 mb-3">
            <Link to="/" className="hover:text-white">
              首页
            </Link>
            <span className="opacity-50">/</span>
            <span className="text-white">网站地图</span>
          </nav>
          <h1 className="text-[28px] sm:text-[38px] font-normal tracking-wide">全站网站地图</h1>
          <span className="block w-11 h-[3px] bg-[#DF9A36] mt-3.5 mb-2.5" />
          <p className="text-[14px] sm:text-[15px] text-white/85">
            覆盖学院 8 大一级栏目、36 项二级服务与五大省部级科研平台专题页
          </p>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
        {/* 8 Main Sections */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {MAIN_NAVIGATION.map((nav, idx) => (
            <div
              key={nav.id}
              className={`border-t-2 pt-4 ${
                nav.accent === 'red' ? 'border-[#A81D24]' : 'border-[#1E3C87]'
              }`}
            >
              <div className="flex items-baseline justify-between mb-4">
                <Link
                  to={nav.path}
                  className={`text-[18px] font-normal hover:underline ${
                    nav.accent === 'red' ? 'text-[#A81D24]' : 'text-[#1E3C87]'
                  }`}
                >
                  0{idx + 1} · {nav.label}
                </Link>
                <span className="text-[12.5px] text-[#999999]">{nav.children.length} 项</span>
              </div>
              <ul className="divide-y divide-[#F0F2F7]">
                {nav.children.map((sub) => (
                  <li key={sub.id}>
                    <Link
                      to={sub.path}
                      className="block py-2.5 text-[14.5px] text-[#444444] hover:text-[#1E3C87] transition-colors"
                    >
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* 5 Research Platforms */}
        <section className="border-t border-[#E5E8F0] pt-10 space-y-5">
          <h2 className="text-[21px] font-normal text-[#111111]">五大省部级科研平台独立专题页</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RESEARCH_PLATFORMS.map((p) => (
              <Link
                key={p.slug}
                to={`/research/platforms/${p.slug}`}
                className="p-4 bg-[#FAFBFD] border border-[#E5E8F0] hover:border-[#1E3C87] text-[14.5px] text-[#222222] hover:text-[#1E3C87] transition-colors flex items-center justify-between gap-2"
              >
                <span>{p.name}</span>
                <span>→</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Campus External Links */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 border-t border-[#E5E8F0] pt-10">
          <div className="space-y-4">
            <h2 className="text-[19px] font-normal text-[#111111]">学院常用服务入口</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14.5px]">
              <Link to="/" className="p-3.5 bg-[#FAFBFD] border border-[#E5E8F0] hover:border-[#1E3C87] text-[#333333] hover:text-[#1E3C87]">
                学院官方网站首页
              </Link>
              <Link to="/mailbox" className="p-3.5 bg-[#FAFBFD] border border-[#E5E8F0] hover:border-[#1E3C87] text-[#333333] hover:text-[#1E3C87]">
                院长、书记信箱
              </Link>
              <Link to="/search" className="p-3.5 bg-[#FAFBFD] border border-[#E5E8F0] hover:border-[#1E3C87] text-[#333333] hover:text-[#1E3C87]">
                全站站内检索
              </Link>
              <Link to="/disclosure/downloads" className="p-3.5 bg-[#FAFBFD] border border-[#E5E8F0] hover:border-[#1E3C87] text-[#333333] hover:text-[#1E3C87]">
                下载中心与表格模板
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-[19px] font-normal text-[#111111]">校内重点系统链接</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14.5px]">
              {KEY_EXTERNAL_LINKS.filter((l) => l.category === 'campus').map((l) => (
                <a
                  key={l.id}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 bg-[#FAFBFD] border border-[#E5E8F0] hover:border-[#1E3C87] flex items-center justify-between text-[#333333] hover:text-[#1E3C87]"
                >
                  <span className="truncate">{l.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#1E3C87] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
