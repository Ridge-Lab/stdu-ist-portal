import React from 'react';
import { Link } from 'react-router-dom';
import { COLLEGE_INFO } from '../data/collegeData';
import { useApp } from '../context/AppContext';
import { BrandEmblem } from './BrandEmblem';
import { ArchitecturalSilhouette } from './ArchitecturalSilhouette';

const QUICK_LINKS = [
  { label: '石家庄铁道大学', enLabel: 'STDU Home', href: 'https://www.stdu.edu.cn', external: true },
  { label: '学校教务系统', enLabel: 'Academic Affairs', href: 'https://jwc.stdu.edu.cn', external: true },
  { label: '学校研究生院', enLabel: 'Graduate School', href: 'https://yjs.stdu.edu.cn', external: true },
  { label: '学校信息门户', enLabel: 'University Portal', href: 'https://my.stdu.edu.cn', external: true },
  { label: '招生信息', enLabel: 'Admissions', href: '/education/admission', external: false },
  { label: '就业服务', enLabel: 'Career Center', href: '/student/career', external: false },
  { label: '院长、书记信箱', enLabel: 'Dean Mailbox', href: '/mailbox', external: false },
  { label: '下载中心', enLabel: 'Downloads', href: '/disclosure/downloads', external: false },
  { label: '网站地图', enLabel: 'Sitemap', href: '/sitemap', external: false },
];

/**
 * 1:1 对标清华大学官网页脚：
 * - 上层：极简三列细底线“常用链接”矩阵（无边框卡片、无冗余箭头）
 * - 下层：深靛蓝校园建筑线稿渐变页脚 + 校院双徽标 + 官方联系方式与备案信息
 */
export const Footer: React.FC = () => {
  const { lang } = useApp();
  const isEn = lang === 'en';

  return (
    <footer className="bg-white">
      {/* Upper Tsinghua-Style Minimal 3x3 Hairline Quick Links */}
      <div className="bg-white border-t border-[#EAECEF]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <h2 className="text-[24px] sm:text-[28px] font-normal text-[#111111] mb-6 sm:mb-8">
            {isEn ? 'Quick Links' : '常用链接'}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 sm:gap-x-16">
            {QUICK_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block py-4 border-b border-[#E4E6EE] hover:border-[#1E3C87] text-[15px] text-[#444444] hover:text-[#1E3C87] transition-colors"
                >
                  {isEn ? item.enLabel : item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="block py-4 border-b border-[#E4E6EE] hover:border-[#1E3C87] text-[15px] text-[#444444] hover:text-[#1E3C87] transition-colors"
                >
                  {isEn ? item.enLabel : item.label}
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* Lower Architectural Line-Art Gradient Footer */}
      <div
        className="relative overflow-hidden text-white border-t-[3px] border-[#D9C064]"
        style={{
          background:
            'linear-gradient(125deg, #122048 0%, #1E3572 48%, #263E82 78%, #142450 100%)',
        }}
      >
        <ArchitecturalSilhouette />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 pt-12 pb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
            <div className="shrink-0">
              <BrandEmblem inverted size="md" showSubtitles />
            </div>

            <div className="text-[13px] text-white/85 space-y-2 lg:text-right leading-relaxed">
              <div>
                {isEn
                  ? 'Address: No.17 North Second Ring East Rd., Shijiazhuang, Hebei 050043'
                  : `地址：${COLLEGE_INFO.address}　邮编：${COLLEGE_INFO.postcode}`}
              </div>
              <div>
                {isEn
                  ? `Tel: ${COLLEGE_INFO.phone} | Admissions: ${COLLEGE_INFO.admissionPhone} | Email: ${COLLEGE_INFO.email}`
                  : `学院电话：${COLLEGE_INFO.phone}　学校招生办：${COLLEGE_INFO.admissionPhone}　邮箱：${COLLEGE_INFO.email}`}
              </div>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/65">
            <div>
              {isEn
                ? `Copyright © ${new Date().getFullYear()} School of Information Science and Technology, Shijiazhuang Tiedao University`
                : `版权所有 © ${new Date().getFullYear()} 石家庄铁道大学信息科学与技术学院　冀公网安备13010202001654号　冀ICP备15027355号-1`}
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://my.stdu.edu.cn"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                {isEn ? 'University Portal' : '学校信息门户'}
              </a>
              <span className="opacity-30">|</span>
              <Link to="/disclosure/downloads" className="hover:text-white transition-colors">
                {isEn ? 'Downloads' : '下载中心'}
              </Link>
              <span className="opacity-30">|</span>
              <Link to="/admin" className="hover:text-white transition-colors">
                {isEn ? 'Admin' : '后台管理'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
