import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Search } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import { FACULTY_DIRECTORY, FACULTY_STATS } from '../data/collegeData';
import { SubPageLayout } from '../components/SubPageLayout';

const DEPT_OPTIONS = [
  '全部系部',
  '计算机科学与技术系',
  '电子信息工程系',
  '软件工程系',
  '网络工程与技术系',
  '数字媒体技术系',
  '电磁环境效应研究中心',
  '信息科学与技术实验中心',
  '学院办公室',
  '学生工作办公室、团委',
] as const;

const TITLE_OPTIONS = ['全部职称', '教授', '副教授', '讲师/青年教师', '实验与教辅', '行政与学工'] as const;
const DEGREE_PROGRAMS = ['全部学位点', '计算机科学与技术', '网络空间安全', '电子信息'] as const;

const formatTitlePos = (title: string, position?: string) => {
  if (!position || position === title) return title;
  if (position.includes(title)) return position;
  return `${title} · ${position}`;
};

export const FacultyPage: React.FC = () => {
  const { tab = 'stats' } = useParams();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'faculty')!;

  const [deptFilter, setDeptFilter] = useState<string>('全部系部');
  const [titleFilter, setTitleFilter] = useState<string>('全部职称');
  const [keyword, setKeyword] = useState('');
  const [programFilter, setProgramFilter] = useState<string>('全部学位点');

  const filteredFaculty = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return FACULTY_DIRECTORY.filter((f) => {
      if (deptFilter !== '全部系部' && f.department !== deptFilter) return false;
      if (titleFilter !== '全部职称' && f.title !== titleFilter) return false;
      if (!q) return true;
      return `${f.name} ${f.department} ${f.title} ${f.position || ''} ${f.researchAreas.join(' ')} ${f.honors.join(' ')} ${f.office}`
        .toLowerCase()
        .includes(q);
    });
  }, [deptFilter, titleFilter, keyword]);

  const filteredSupervisors = useMemo(() => {
    return FACULTY_DIRECTORY.filter((f) => {
      if (!f.supervisorType || f.supervisorType.length === 0) return false;
      if (programFilter === '全部学位点') return true;
      return f.degreePrograms?.includes(programFilter as '计算机科学与技术' | '网络空间安全' | '电子信息');
    });
  }, [programFilter]);

  return (
    <SubPageLayout section={section} activeSubId={tab}>
      {/* =================================================================
          1. 师资概况
      ================================================================= */}
      {tab === 'stats' && (
        <div className="space-y-12">
          <section className="max-w-4xl">
            <h2 className="text-[24px] sm:text-[26px] font-normal text-[#111111]">师资队伍建设概况</h2>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-6" />
            <p className="text-[15.5px] sm:text-[16px] text-[#333333] leading-[2.0]">
              {FACULTY_STATS.summary}
            </p>
          </section>

          <section className="border-y border-[#E5E8F0] py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E5E8F0]">
            {FACULTY_STATS.metrics.map((m) => (
              <div key={m.label} className="lg:px-6 first:lg:pl-0">
                <div className="text-[13.5px] text-[#666666]">{m.label}</div>
                <div className="font-num text-[30px] sm:text-[34px] font-normal text-[#1E3C87] mt-1.5 leading-tight">
                  {m.value}
                </div>
                <div className="text-[13px] text-[#888888] mt-1.5">{m.note}</div>
              </div>
            ))}
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-5">
              <h3 className="text-[19px] font-normal text-[#111111] pb-3 border-b border-[#E5E8F0]">
                职称梯队结构
              </h3>
              <div className="space-y-4">
                {FACULTY_STATS.titleDistribution.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-[14px] text-[#444444] mb-1.5">
                      <span>{bar.label}</span>
                      <span className="font-num text-[#1E3C87]">{bar.percent}%</span>
                    </div>
                    <div className="h-[5px] bg-[#EEF1F7] overflow-hidden">
                      <div className="h-full bg-[#1E3C87]" style={{ width: `${bar.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[12.5px] text-[#888888]">{FACULTY_STATS.structureNote}</p>
            </div>

            <div className="space-y-5">
              <h3 className="text-[19px] font-normal text-[#111111] pb-3 border-b border-[#E5E8F0]">
                学历结构与高层次人才
              </h3>
              <div className="space-y-4">
                {FACULTY_STATS.degreeDistribution.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-[14px] text-[#444444] mb-1.5">
                      <span>{bar.label}</span>
                      <span className="font-num text-[#1E3C87]">{bar.percent}%</span>
                    </div>
                    <div className="h-[5px] bg-[#EEF1F7] overflow-hidden">
                      <div className="h-full bg-[#2B52B0]" style={{ width: `${bar.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-[#F0F2F7] text-[13.5px] text-[#555555] leading-[1.8]">
                <span className="text-[#111111] font-medium">高层次人才队伍：</span>
                中国工程院院士 · 河北省“三三三人才工程”入选者 · 河北省青年拔尖人才 · 全国高校黄大年式教学团队骨干
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================
          2. 教师名录
      ================================================================= */}
      {tab === 'directory' && (
        <div className="space-y-8">
          {/* Clean Filter Strip */}
          <div className="bg-[#FAFBFD] border-t-2 border-[#1E3C87] border-b border-[#E5E8F0] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#888888] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="按教师姓名、研究方向（如：人工智能、电磁、安全）检索..."
                  className="w-full pl-10 pr-4 py-2.5 border border-[#D8DCE6] bg-white text-[15px] focus:outline-none focus:border-[#1E3C87]"
                />
              </div>
              <select
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="px-4 py-2.5 border border-[#D8DCE6] bg-white text-[15px] text-[#333333] focus:outline-none focus:border-[#1E3C87]"
              >
                {DEPT_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[13.5px] text-[#666666] mr-1">系部快捷筛选：</span>
              {DEPT_OPTIONS.map((d) => {
                const cnt = d === '全部系部'
                  ? FACULTY_DIRECTORY.length
                  : FACULTY_DIRECTORY.filter((x) => x.department === d).length;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDeptFilter(d)}
                    className={`px-3 py-1 text-[13px] transition-colors ${
                      deptFilter === d
                        ? 'bg-[#1E3C87] text-white font-medium'
                        : 'bg-white border border-[#DCE0EC] text-[#444444] hover:border-[#1E3C87] hover:text-[#1E3C87]'
                    }`}
                  >
                    {d}（{cnt}）
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-[14px] text-[#666666]">职称筛选：</span>
              {TITLE_OPTIONS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTitleFilter(t)}
                  className={`px-3.5 py-1.5 text-[14px] transition-colors ${
                    titleFilter === t
                      ? 'bg-[#1E3C87] text-white font-medium'
                      : 'bg-white border border-[#DCE0EC] text-[#444444] hover:border-[#1E3C87] hover:text-[#1E3C87]'
                  }`}
                >
                  {t}
                </button>
              ))}
              <span className="ml-auto text-[14px] text-[#666666]">
                共 <strong className="text-[#1E3C87] font-medium">{filteredFaculty.length}</strong> 位教职工
              </span>
            </div>
          </div>

          {/* Crisp 2-Column Aligned Academic Directory */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredFaculty.map((f) => (
              <Link
                key={f.id}
                to={`/faculty/profile/${f.id}`}
                className="group bg-white border border-[#E5E8F0] hover:border-[#1E3C87] p-6 transition-colors flex gap-5 items-start"
              >
                <div className="w-[96px] h-[128px] overflow-hidden border border-[#E0E4EE] bg-[#F4F6FA] shrink-0">
                  {f.photo ? (
                    <img
                      src={f.photo}
                      alt={f.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#1B3476] text-white flex items-center justify-center text-3xl font-normal">
                      {f.name.slice(0, 1)}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between min-h-[128px]">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#F0F2F7]">
                      <h3 className="text-[20px] font-normal text-[#111111] group-hover:text-[#1E3C87] transition-colors">
                        {f.name}
                      </h3>
                      <span className="text-[13.5px] text-[#1E3C87]">
                        {formatTitlePos(f.title, f.position)}
                      </span>
                    </div>

                    <div className="text-[13.5px] text-[#777777] mt-2">
                      {f.department}
                      {f.office ? ` ｜ ${f.office}` : ''}
                    </div>

                    <p className="text-[14.5px] text-[#444444] leading-[1.7] mt-2 line-clamp-2">
                      <span className="text-[#222222] font-medium">研究方向：</span>
                      {f.researchAreas.join('、')}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-end text-[13.5px] text-[#1E3C87] group-hover:underline">
                    进入个人主页 →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================
          3. 研究生导师
      ================================================================= */}
      {tab === 'supervisors' && (
        <div className="space-y-8">
          <div className="bg-[#FAFBFD] border-t-2 border-[#1E3C87] border-b border-[#E5E8F0] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-[20px] font-normal text-[#111111]">研究生导师名录</h2>
              <p className="text-[14px] text-[#666666] mt-1">
                按学位点筛选计算机科学与技术、网络空间安全（学硕）及电子信息（专硕）导师
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {DEGREE_PROGRAMS.map((prog) => (
                <button
                  key={prog}
                  type="button"
                  onClick={() => setProgramFilter(prog)}
                  className={`px-4 py-2 text-[14px] transition-colors ${
                    programFilter === prog
                      ? 'bg-[#1E3C87] text-white font-medium'
                      : 'bg-white border border-[#DCE0EC] text-[#444444] hover:border-[#1E3C87] hover:text-[#1E3C87]'
                  }`}
                >
                  {prog}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSupervisors.map((sup) => (
              <div
                key={sup.id}
                className="group bg-white border border-[#E5E8F0] hover:border-[#1E3C87] p-6 transition-colors flex gap-5 items-start"
              >
                <Link
                  to={`/faculty/profile/${sup.id}`}
                  className="w-[96px] h-[128px] overflow-hidden border border-[#E0E4EE] bg-[#F4F6FA] shrink-0 block"
                >
                  {sup.photo ? (
                    <img
                      src={sup.photo}
                      alt={sup.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#1B3476] text-white flex items-center justify-center text-3xl font-normal">
                      {sup.name.slice(0, 1)}
                    </div>
                  )}
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between min-h-[128px]">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#F0F2F7]">
                      <Link
                        to={`/faculty/profile/${sup.id}`}
                        className="text-[20px] font-normal text-[#111111] group-hover:text-[#1E3C87] transition-colors"
                      >
                        {sup.name}
                      </Link>
                      <span className="text-[14px] text-[#1E3C87]">
                        {sup.title}
                        {sup.supervisorType?.length ? ` · ${sup.supervisorType.join(' / ')}` : ''}
                      </span>
                    </div>

                    <div className="text-[14px] text-[#333333] leading-snug">
                      <span className="text-[#777777]">招生学位点：</span>
                      {sup.degreePrograms?.join('、')}
                    </div>

                    <p className="text-[14px] text-[#555555] leading-[1.65] line-clamp-2">
                      <span className="text-[#777777]">指导方向：</span>
                      {sup.researchAreas.join('、')}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-2.5 border-t border-[#F3F5FA] flex items-center justify-between text-[13.5px]">
                    <Link
                      to={`/faculty/profile/${sup.id}`}
                      className="text-[#1E3C87] hover:underline"
                    >
                      查看个人主页 →
                    </Link>
                    <a
                      href="https://yjs.stdu.edu.cn"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#666666] hover:text-[#1E3C87] transition-colors"
                    >
                      研招目录 <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================
          4. 人才招聘
      ================================================================= */}
      {tab === 'recruitment' && (
        <div className="space-y-12">
          <section className="max-w-4xl space-y-5">
            <h2 className="text-[24px] sm:text-[28px] font-normal text-[#111111]">
              诚聘海内外信息学科高层次人才与优秀博士
            </h2>
            <span className="block w-11 h-[3px] bg-[#1E3C87]" />
            <p className="text-[15.5px] sm:text-[16px] text-[#333333] leading-[1.95]">
              围绕人工智能、网络空间安全、电子信息与电磁信号处理、软件工程与数字媒体技术方向，石家庄铁道大学信息科学与技术学院常年面向海内外招聘学科领军人才、学术骨干与优秀博士毕业生。
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="http://zp.stdu.edu.cn/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[14px] transition-colors"
              >
                前往石家庄铁道大学官方招聘系统 <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/overview/contact"
                className="inline-flex items-center px-5 py-2.5 border border-[#D4DAE8] hover:border-[#1E3C87] text-[#333333] hover:text-[#1E3C87] text-[14px] transition-colors"
              >
                查看学院人事联系方式
              </Link>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[#E5E8F0] pt-9">
            <div className="space-y-4">
              <h3 className="text-[19px] font-normal text-[#111111]">重点招聘学科方向</h3>
              <ul className="divide-y divide-[#EEF0F5] text-[15px] text-[#444444]">
                {[
                  '计算机科学与技术（人工智能、大模型、数据科学、系统结构）',
                  '网络空间安全（工控安全、密码学、隐私计算、网络攻防）',
                  '电子信息工程（电磁环境效应、信号检测、嵌入式与智能硬件）',
                  '软件工程与数字媒体技术（信创软件、计算机图形学、虚拟现实）',
                ].map((item) => (
                  <li key={item} className="py-3 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[19px] font-normal text-[#111111]">基本应聘条件与支持保障</h3>
              <ul className="divide-y divide-[#EEF0F5] text-[15px] text-[#444444]">
                {[
                  '拥护党的教育方针，具有良好的师德师风、团队协作精神与科研潜力',
                  '具有海内外知名高校博士学位，在本学科领域发表过高水平学术成果',
                  '按学校高层次人才引进政策提供科研启动经费、安家补助及五大省部级科研平台实验支持',
                  '人事咨询电话：0311-87935425 ｜ 联系邮箱：ist@stdu.edu.cn',
                ].map((item) => (
                  <li key={item} className="py-3 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}
    </SubPageLayout>
  );
};
