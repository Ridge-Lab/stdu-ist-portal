import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import {
  ACADEMIC_EXCHANGES,
  COOPERATION_PARTNERS,
  RESEARCH_ACHIEVEMENTS,
  RESEARCH_PLATFORMS,
  RESEARCH_TEAMS,
} from '../data/researchAndCampusData';
import { SubPageLayout } from '../components/SubPageLayout';

export const ResearchPage: React.FC = () => {
  const { tab = 'platforms' } = useParams();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'research')!;

  return (
    <SubPageLayout section={section} activeSubId={tab}>
      {/* =================================================================
          1. 科研平台（清华 kxyj.htm 宽幅摄影图文展陈）
      ================================================================= */}
      {tab === 'platforms' && (
        <div className="space-y-10">
          <div className="max-w-3xl">
            <h2 className="text-[24px] sm:text-[26px] font-normal text-[#111111]">
              省部级科研与实验教学平台
            </h2>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-4" />
            <p className="text-[15px] text-[#555555] leading-[1.85]">
              学院建有五大省部级科研与教学平台，面向轨道交通智能化、电磁环境效应、人工智能与信创软件开展有组织科研攻关。点击任意平台可查阅详细方向、硬件环境与代表性成果。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RESEARCH_PLATFORMS.map((plat) => (
              <Link
                key={plat.slug}
                to={`/research/platforms/${plat.slug}`}
                className="group block border-b border-[#E5E8F0] pb-7 hover:border-[#1E3C87] transition-colors"
              >
                <div className="overflow-hidden aspect-[16/10] bg-[#F2F4F8] mb-5">
                  <img
                    src={plat.image}
                    alt={plat.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="text-[13px] text-[#1E3C87] mb-1.5">{plat.level}</div>
                <h3 className="text-[20px] font-normal text-[#111111] group-hover:text-[#1E3C87] leading-snug transition-colors">
                  {plat.name}
                </h3>
                <p className="text-[14.5px] text-[#555555] leading-[1.8] mt-2.5">{plat.tagline}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-[14px] text-[#1E3C87] group-hover:translate-x-0.5 transition-transform">
                  <span>查看平台详情</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================
          2. 科研团队
      ================================================================= */}
      {tab === 'teams' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {RESEARCH_TEAMS.map((team) => (
            <article key={team.name} className="py-7 sm:py-8 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-[21px] font-normal text-[#111111]">{team.name}</h2>
                <span className="text-[13.5px] text-[#1E3C87]">依托平台：{team.platform}</span>
              </div>
              <div className="space-y-1.5 text-[15px] text-[#444444] leading-[1.85]">
                <p>
                  <span className="text-[#111111] font-medium">带头人与骨干：</span>
                  {team.lead}
                </p>
                <p>
                  <span className="text-[#111111] font-medium">成员构成：</span>
                  {team.members}
                </p>
                <p>
                  <span className="text-[#111111] font-medium">核心研究方向：</span>
                  {team.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* =================================================================
          3. 项目与成果
      ================================================================= */}
      {tab === 'achievements' && (
        <div className="space-y-12">
          <section className="bg-[#F6F7FB] border-t-2 border-[#1E3C87] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-[24px] sm:text-[26px] font-normal text-[#111111]">
                科研项目与标志性成果概览
              </h2>
              <p className="text-[15px] text-[#444444] leading-[1.9]">
                {RESEARCH_ACHIEVEMENTS.summary}
              </p>
            </div>
            <div className="lg:border-l lg:border-[#DCE1EE] lg:pl-10 shrink-0">
              <div className="text-[13.5px] text-[#666666]">{RESEARCH_ACHIEVEMENTS.fundingPeriod}</div>
              <div className="font-num text-[38px] sm:text-[44px] font-normal text-[#1E3C87] mt-1 leading-none">
                {RESEARCH_ACHIEVEMENTS.fundingHeadline}
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RESEARCH_ACHIEVEMENTS.categories.map((cat, idx) => (
              <div key={cat.title} className="border-t-2 border-[#1E3C87] pt-5 space-y-3">
                <div className="font-num text-[14px] text-[#888888]">0{idx + 1}</div>
                <h3 className="text-[19px] font-normal text-[#111111]">{cat.title}</h3>
                <p className="text-[14.5px] text-[#555555] leading-[1.85]">{cat.detail}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* =================================================================
          4. 学术交流
      ================================================================= */}
      {tab === 'exchange' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {ACADEMIC_EXCHANGES.map((ex) => (
            <article
              key={ex.title}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
            >
              <div className="md:col-span-2 font-num text-[14.5px] text-[#888888]">
                {ex.date}
              </div>
              <div className="md:col-span-10 space-y-1.5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span
                    className={`text-[13px] font-medium ${
                      ex.status === '预告' ? 'text-[#1E3C87]' : 'text-[#888888]'
                    }`}
                  >
                    {ex.status} · {ex.type}
                  </span>
                </div>
                <h3 className="text-[18.5px] font-normal text-[#111111] leading-snug">{ex.title}</h3>
                <p className="text-[14px] text-[#666666]">
                  主讲/参与：{ex.speaker} ｜ 地点：{ex.venue}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* =================================================================
          5. 合作共建
      ================================================================= */}
      {tab === 'cooperation' && (
        <div className="space-y-10">
          <div className="max-w-3xl">
            <h2 className="text-[24px] sm:text-[26px] font-normal text-[#111111]">
              校企协同共建与校际联合创新
            </h2>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-4" />
            <p className="text-[15px] text-[#555555] leading-[1.85]">
              学院深度链接轨道交通头部科研院所、国产基础软件领军企业与京冀高水平兄弟院校，共建联合实验室、产教融合项目与研究生实践基地。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {COOPERATION_PARTNERS.map((p) => (
              <div key={p.name} className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-6 sm:p-7 space-y-2.5">
                <div className="text-[13px] text-[#1E3C87] font-medium">{p.type}</div>
                <h3 className="text-[20px] font-normal text-[#111111]">{p.name}</h3>
                <div className="text-[14px] text-[#444444] font-medium">{p.highlight}</div>
                <p className="text-[14.5px] text-[#555555] leading-[1.85] pt-1">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </SubPageLayout>
  );
};
