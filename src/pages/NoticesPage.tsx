import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import { useApp } from '../context/AppContext';
import { SubPageLayout } from '../components/SubPageLayout';

const COLLEGE_CATEGORIES = ['全部', '行政', '教学', '科研', '学工'] as const;

export const NoticesPage: React.FC = () => {
  const { tab = 'college' } = useParams();
  const { notices } = useApp();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'notices')!;

  const [catFilter, setCatFilter] = useState<string>('全部');
  const [keyword, setKeyword] = useState('');

  const list = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return notices
      .filter((n) => n.section === tab)
      .filter((n) => (tab !== 'college' || catFilter === '全部' ? true : n.category === catFilter))
      .filter((n) =>
        !q ? true : `${n.title} ${n.summary} ${n.department} ${n.category}`.toLowerCase().includes(q)
      )
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.date.localeCompare(a.date));
  }, [notices, tab, catFilter, keyword]);

  return (
    <SubPageLayout section={section} activeSubId={tab}>
      <div className="space-y-8">
        {/* Clean Tsinghua Filter & Inline Search Strip */}
        <div className="pb-5 border-b border-[#E5E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {tab === 'college' ? (
            <div className="flex flex-wrap items-center gap-2">
              {COLLEGE_CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`px-3.5 py-1.5 text-[14px] transition-colors ${
                    catFilter === c
                      ? 'bg-[#1E3C87] text-white font-medium'
                      : 'text-[#555555] hover:text-[#1E3C87] border border-[#E2E6F0] bg-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          ) : (
            <div className="text-[14px] text-[#666666]">
              按发布时间倒序排列 · 共 {list.length} 条记录
            </div>
          )}

          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="筛选本栏目..."
              className="w-full pl-9 pr-3 py-2 border-b border-[#D0D5E2] focus:border-[#1E3C87] bg-transparent text-[14px] focus:outline-none"
            />
          </div>
        </div>

        {/* Tsinghua Editorial Notice Feed */}
        {list.length === 0 ? (
          <div className="py-16 text-center text-[15px] text-[#777777]">当前筛选条件下暂无公告记录。</div>
        ) : (
          <div className="divide-y divide-[#EAECEF] border-b border-[#EAECEF]">
            {list.map((item) => (
              <Link
                key={item.id}
                to={`/notices/detail/${item.id}`}
                className="group block py-6 sm:py-7 hover:bg-[#FAFBFD] transition-colors -mx-3 px-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-7">
                  <div className="sm:w-20 shrink-0 flex sm:flex-col items-baseline sm:items-start gap-2 sm:gap-0.5">
                    <span className="font-num text-[28px] sm:text-[32px] font-normal text-[#1E3C87] leading-none">
                      {item.date.slice(8, 10)}
                    </span>
                    <span className="font-num text-[12.5px] text-[#888888]">{item.date.slice(0, 7)}</span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-2">
                    <h2 className="text-[18px] sm:text-[19.5px] font-normal text-[#111111] group-hover:text-[#1E3C87] leading-[1.45] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-[14.5px] text-[#555555] leading-[1.78] line-clamp-2">
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-0.5 text-[13px] text-[#8E9AB8]">
                      <span>{item.department}</span>
                      {item.eventTime && <span className="text-[#1E3C87]">时间：{item.eventTime}</span>}
                      {item.location && <span>地点：{item.location}</span>}
                      {item.attachmentName && <span>附件：{item.attachmentName}</span>}
                      <span className="ml-auto text-[#999999]">阅读 {item.views}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </SubPageLayout>
  );
};
