import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Download, Lock, Search } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import {
  ANNUAL_REPORTS,
  REGULATIONS_LIST,
  SERVICE_GUIDES,
} from '../data/noticesAndDisclosureData';
import { useApp } from '../context/AppContext';
import { SubPageLayout } from '../components/SubPageLayout';

const DL_CATEGORIES = ['全部', '培养方案', '教务表格', '科研管理', '党团与学工', '毕业与学位'] as const;

export const DisclosurePage: React.FC = () => {
  const { tab = 'regulations' } = useParams();
  const { downloads, triggerDownload, user } = useApp();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'disclosure')!;

  const [dlCategory, setDlCategory] = useState<string>('全部');
  const [dlQuery, setDlQuery] = useState('');

  const filteredDownloads = useMemo(() => {
    const q = dlQuery.trim().toLowerCase();
    return downloads.filter((d) => {
      if (dlCategory !== '全部' && d.category !== dlCategory) return false;
      if (!q) return true;
      return `${d.title} ${d.description} ${d.category}`.toLowerCase().includes(q);
    });
  }, [downloads, dlCategory, dlQuery]);

  return (
    <SubPageLayout section={section} activeSubId={tab}>
      {/* =================================================================
          1. 规章制度
      ================================================================= */}
      {tab === 'regulations' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {REGULATIONS_LIST.map((reg) => (
            <div
              key={reg.id}
              className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <h3 className="text-[17px] font-normal text-[#111111]">{reg.title}</h3>
                <div className="text-[13.5px] text-[#888888]">
                  {reg.code} ｜ 修订日期：{reg.updatedAt}
                </div>
              </div>
              <button
                type="button"
                onClick={() => triggerDownload(downloads[2])}
                className="px-4 py-2 border border-[#1E3C87] text-[#1E3C87] hover:bg-[#1E3C87] hover:text-white text-[13.5px] shrink-0 self-start sm:self-center transition-colors"
              >
                查阅 / 下载
              </button>
            </div>
          ))}
        </div>
      )}

      {/* =================================================================
          2. 年度报告
      ================================================================= */}
      {tab === 'reports' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {ANNUAL_REPORTS.map((rep) => (
            <article key={rep.title} className="py-8 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="text-[13.5px] text-[#1E3C87] font-medium">{rep.year} 年度公开报告</div>
                  <h2 className="text-[22px] font-normal text-[#111111] mt-1">{rep.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const file = downloads.find((d) => d.id === 'dl-report-teaching') || downloads[0];
                    if (file) triggerDownload(file);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[13.5px] transition-colors shrink-0"
                >
                  <Download className="w-3.5 h-3.5" /> 下载年度报告摘要
                </button>
              </div>
              <p className="text-[15px] text-[#444444] leading-[1.9] max-w-4xl">{rep.summary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                {rep.metrics.map((m) => (
                  <div key={m} className="bg-[#FAFBFD] border-l-2 border-[#1E3C87] px-4 py-3 text-[14px] text-[#333333]">
                    {m}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* =================================================================
          3. 办事指南
      ================================================================= */}
      {tab === 'guides' && (
        <div className="space-y-10">
          {SERVICE_GUIDES.map((g) => (
            <section key={g.id} className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#E5E8F0]">
                <h2 className="text-[20px] font-normal text-[#111111]">{g.title}</h2>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13.5px] text-[#666666]">
                  <span>面向：{g.audience}</span>
                  <span>时限：{g.timeEstimate}</span>
                  <span>办理地点：{g.office}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {g.steps.map((step, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E8F0] p-4 space-y-2">
                    <div className="font-num text-[14px] text-[#1E3C87] font-medium">
                      第 {idx + 1} 步
                    </div>
                    <p className="text-[14px] text-[#444444] leading-[1.75]">{step}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* =================================================================
          4. 下载中心
      ================================================================= */}
      {tab === 'downloads' && (
        <div className="space-y-8">
          <div className="border-l-[3px] border-[#1E3C87] bg-[#FAFBFD] px-5 py-3.5 text-[14px] text-[#444444]">
            {user
              ? `当前已登录统一身份认证（${user.name}），可免二次登录直接下载全部校内专享表格。`
              : '公开培养方案与常用模板可直接下载；标注“需校内账号登录”的内部表格支持统一身份认证登录后直接下载。'}
          </div>

          <div className="pb-5 border-b border-[#E5E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {DL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDlCategory(cat)}
                  className={`px-3.5 py-1.5 text-[14px] transition-colors ${
                    dlCategory === cat
                      ? 'bg-[#1E3C87] text-white font-medium'
                      : 'border border-[#E2E6F0] bg-white text-[#555555] hover:text-[#1E3C87]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative sm:w-60">
              <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={dlQuery}
                onChange={(e) => setDlQuery(e.target.value)}
                placeholder="检索表格或模板..."
                className="w-full pl-9 pr-3 py-2 border-b border-[#D0D5E2] focus:border-[#1E3C87] bg-transparent text-[14px] focus:outline-none"
              />
            </div>
          </div>

          <div className="divide-y divide-[#EAECEF] border-b border-[#EAECEF]">
            {filteredDownloads.map((item) => (
              <div
                key={item.id}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-[17px] font-normal text-[#111111]">{item.title}</h3>
                  <p className="text-[14px] text-[#666666] leading-relaxed">{item.description}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#8E9AB8]">
                    <span>
                      {item.format} · {item.size}
                    </span>
                    <span>更新：{item.updatedAt}</span>
                    <span>已下载 {item.downloads} 次</span>
                    {item.requiresSso && (
                      <span className="inline-flex items-center gap-1 text-[#1E3C87]">
                        <Lock className="w-3.5 h-3.5" /> 需校内账号登录
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => triggerDownload(item)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[13.5px] shrink-0 self-start sm:self-center transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> 下载
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </SubPageLayout>
  );
};
