import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import { RESEARCH_PLATFORMS } from '../data/researchAndCampusData';
import { SubPageLayout } from '../components/SubPageLayout';

export const PlatformDetailPage: React.FC = () => {
  const { slug } = useParams();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'research')!;
  const platform = RESEARCH_PLATFORMS.find((p) => p.slug === slug) || RESEARCH_PLATFORMS[0];
  const siblings = RESEARCH_PLATFORMS.filter((p) => p.slug !== platform.slug);

  return (
    <SubPageLayout
      section={section}
      activeSubId="platforms"
      customTitle={platform.name}
      customBreadcrumb={platform.shortName}
      customSubtitle={platform.tagline}
    >
      <div className="space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E8F0]">
          <Link
            to="/research/platforms"
            className="inline-flex items-center gap-1.5 text-[14.5px] text-[#1E3C87] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> 返回科研平台总览
          </Link>
          <span className="text-[14px] text-[#666666]">
            {platform.level} ｜ {platform.established}
          </span>
        </div>

        {/* Full-Width Documentary Photo */}
        <div className="overflow-hidden bg-[#F2F4F8] aspect-[21/9]">
          <img src={platform.image} alt={platform.name} className="w-full h-full object-cover" />
        </div>

        {/* Overview Prose */}
        <section className="max-w-4xl space-y-4">
          <h2 className="text-[24px] font-normal text-[#111111]">平台定位与建设简介</h2>
          <span className="block w-10 h-[3px] bg-[#1E3C87]" />
          <p className="text-[15.5px] text-[#333333] leading-[2.0]">{platform.overview}</p>
        </section>

        {/* Directions & Facilities */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[#E5E8F0] pt-9">
          <div className="space-y-4">
            <h3 className="text-[20px] font-normal text-[#111111]">核心研究方向</h3>
            <ul className="divide-y divide-[#EEF0F5] text-[15px] text-[#444444]">
              {platform.directions.map((d) => (
                <li key={d} className="py-3 leading-relaxed">
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-[20px] font-normal text-[#111111]">实验仪器与算力环境</h3>
              <ul className="divide-y divide-[#EEF0F5] text-[15px] text-[#444444]">
                {platform.facilities.map((fac) => (
                  <li key={fac} className="py-2.5 leading-relaxed">
                    {fac}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-[20px] font-normal text-[#111111]">代表性成果</h3>
              <ul className="divide-y divide-[#EEF0F5] text-[15px] text-[#444444]">
                {platform.achievements.map((ach) => (
                  <li key={ach} className="py-2.5 leading-relaxed">
                    {ach}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="py-4 border-y border-[#E5E8F0] flex flex-wrap items-center justify-between gap-3 text-[14px] text-[#666666]">
          <span>平台地点：{platform.contactOffice}</span>
          <span>团队统筹：{platform.director}</span>
        </div>

        {/* Other Platforms */}
        <section className="space-y-4">
          <h3 className="text-[17px] font-medium text-[#111111]">学院其余省部级科研平台</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siblings.map((s) => (
              <Link
                key={s.slug}
                to={`/research/platforms/${s.slug}`}
                className="p-4 bg-[#FAFBFD] border border-[#E5E8F0] hover:border-[#1E3C87] text-[14.5px] text-[#222222] hover:text-[#1E3C87] transition-colors flex items-center justify-between gap-3"
              >
                <span>{s.name}</span>
                <span className="shrink-0">→</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </SubPageLayout>
  );
};
