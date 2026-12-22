import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import { PARTY_DATA } from '../data/researchAndCampusData';
import { useApp } from '../context/AppContext';
import { SubPageLayout } from '../components/SubPageLayout';

export const PartyPage: React.FC = () => {
  const { tab = 'committee' } = useParams();
  const { downloads, triggerDownload } = useApp();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'party')!;

  const handlePartyKitDownload = () => {
    const kit = downloads.find((d) => d.id === 'dl-party-kit') || downloads[0];
    if (kit) triggerDownload(kit);
  };

  return (
    <SubPageLayout section={section} activeSubId={tab}>
      {tab === 'committee' && (
        <div className="space-y-12">
          <section className="max-w-4xl">
            <h2 className="text-[24px] sm:text-[26px] font-normal text-[#111111]">
              信息科学与技术学院党委概况
            </h2>
            <span className="block w-10 h-[3px] bg-[#A81D24] mt-3 mb-6" />
            <p className="text-[15.5px] sm:text-[16px] text-[#333333] leading-[2.0]">
              {PARTY_DATA.committeeIntro}
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
            {PARTY_DATA.committeeRoles.map((item) => (
              <div key={item.role} className="border-t-2 border-[#A81D24] bg-[#FDF9F9] p-6 space-y-2.5">
                <h3 className="text-[18px] font-medium text-[#A81D24]">{item.role}</h3>
                <p className="text-[14.5px] text-[#444444] leading-[1.85]">{item.duties}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {tab === 'branches' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {PARTY_DATA.branches.map((br) => (
            <article key={br.name} className="py-7 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-[20px] font-normal text-[#111111]">{br.name}</h2>
                <span className="text-[14px] text-[#A81D24] font-medium">{br.count}</span>
              </div>
              <p className="text-[15px] text-[#555555] leading-[1.85]">{br.focus}</p>
            </article>
          ))}
        </div>
      )}

      {tab === 'study' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {PARTY_DATA.studyMaterials.map((m) => (
            <div
              key={m.title}
              className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <h3 className="text-[16.5px] font-normal text-[#111111] leading-snug">{m.title}</h3>
              <span className="font-num text-[13.5px] text-[#888888] shrink-0">{m.date}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'activities' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {PARTY_DATA.activities.map((act) => (
            <article key={act.title} className="py-7 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-[19px] font-normal text-[#111111]">{act.title}</h3>
                <span className="font-num text-[13.5px] text-[#888888] shrink-0">{act.date}</span>
              </div>
              <p className="text-[15px] text-[#555555] leading-[1.85]">{act.summary}</p>
            </article>
          ))}
        </div>
      )}

      {tab === 'development' && (
        <div className="space-y-10">
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#E5E8F0]">
              <div>
                <h2 className="text-[23px] font-normal text-[#111111]">党员发展标准化五步流程</h2>
                <p className="text-[14px] text-[#666666] mt-1">
                  严格依据《中国共产党发展党员工作细则》规范组织培养与公示
                </p>
              </div>
              <button
                type="button"
                onClick={handlePartyKitDownload}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#A81D24] hover:bg-[#8A161C] text-white text-[14px] transition-colors"
              >
                <Download className="w-4 h-4" /> 下载发展材料规范模板包
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
              {PARTY_DATA.developmentSteps.map((s) => (
                <div
                  key={s.step}
                  className="border-t-2 border-[#A81D24] bg-[#FDF9F9] p-5 space-y-2"
                >
                  <div className="font-num text-[13.5px] text-[#A81D24] font-medium">
                    第 {s.step} 阶段
                  </div>
                  <div className="text-[16px] font-medium text-[#111111]">{s.stage}</div>
                  <p className="text-[13.5px] text-[#555555] leading-[1.75]">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-[#FAFBFD] border-l-[3px] border-[#1E3C87] px-6 py-5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-[14.5px] text-[#444444]">
              查阅近期积极分子、发展对象、预备党员接收与转正公开公示
            </div>
            <Link
              to="/notices/publicity"
              className="px-5 py-2 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[14px] transition-colors"
            >
              前往公示专区 →
            </Link>
          </div>
        </div>
      )}
    </SubPageLayout>
  );
};
