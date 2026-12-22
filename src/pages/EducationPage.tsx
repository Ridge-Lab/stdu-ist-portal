import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Download, ExternalLink } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import {
  COLLEGE_INFO,
  GRADUATE_PROGRAMS,
  PRACTICE_AND_INNOVATION,
  TEACHING_CONSTRUCTION,
  UNDERGRAD_MAJORS,
} from '../data/collegeData';
import { useApp } from '../context/AppContext';
import { SubPageLayout } from '../components/SubPageLayout';

export const EducationPage: React.FC = () => {
  const { tab = 'undergraduate' } = useParams();
  const { downloads, triggerDownload } = useApp();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'education')!;

  const handlePlanDownload = (planId?: string) => {
    const target = downloads.find((d) => d.id === planId) || downloads[0];
    if (target) triggerDownload(target);
  };

  return (
    <SubPageLayout section={section} activeSubId={tab}>
      {/* Quiet Top Quick Academic Links Bar (Tsinghua clean hairline strip) */}
      <div className="mb-10 pb-5 border-b border-[#E5E8F0] flex flex-wrap items-center justify-between gap-4 text-[14px]">
        <span className="text-[#666666]">
          选课成绩查询及硕博报考可直达学校官方业务系统
        </span>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://jwc.stdu.edu.cn"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#1E3C87] hover:underline"
          >
            学校教务管理系统 <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <span className="text-[#D8DCE6]">|</span>
          <a
            href="https://yjs.stdu.edu.cn"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#1E3C87] hover:underline"
          >
            学校研究生学院 <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* =================================================================
          1. 本科专业
      ================================================================= */}
      {tab === 'undergraduate' && (
        <div className="divide-y divide-[#E5E8F0] border-b border-[#E5E8F0]">
          {UNDERGRAD_MAJORS.map((major) => (
            <article key={major.code} className="py-8 first:pt-0 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="text-[22px] sm:text-[24px] font-normal text-[#111111]">
                      {major.name}
                    </h2>
                    <span className="font-num text-[14px] text-[#888888]">{major.code}</span>
                    <span className="text-[14px] text-[#1E3C87]">{major.badges.join(' · ')}</span>
                  </div>
                  <div className="text-[13.5px] text-[#777777] mt-1">
                    {major.department} ｜ {major.duration}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handlePlanDownload(major.planFileId)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#1E3C87] text-[#1E3C87] hover:bg-[#1E3C87] hover:text-white text-[13.5px] transition-colors shrink-0"
                >
                  <Download className="w-3.5 h-3.5" /> 下载培养方案
                </button>
              </div>

              <p className="text-[15px] text-[#444444] leading-[1.9] max-w-5xl">{major.overview}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 text-[14px]">
                <div className="bg-[#FAFBFD] border-l-2 border-[#1E3C87] px-5 py-4">
                  <div className="text-[#111111] font-medium mb-1.5">核心专业课程</div>
                  <p className="text-[#555555] leading-[1.8]">{major.coreCourses.join('、')}</p>
                </div>
                <div className="bg-[#FAFBFD] border-l-2 border-[#C8D1E6] px-5 py-4">
                  <div className="text-[#111111] font-medium mb-1.5">毕业去向与深造领域</div>
                  <p className="text-[#555555] leading-[1.8]">{major.careers}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* =================================================================
          2. 研究生教育
      ================================================================= */}
      {tab === 'graduate' && (
        <div className="space-y-12">
          <div className="divide-y divide-[#E5E8F0] border-b border-[#E5E8F0]">
            {GRADUATE_PROGRAMS.map((gp) => (
              <article key={gp.code} className="py-8 first:pt-0 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h2 className="text-[22px] sm:text-[24px] font-normal text-[#111111]">
                        {gp.name}
                      </h2>
                      <span className="text-[14px] text-[#1E3C87] font-medium">{gp.type}</span>
                      <span className="font-num text-[14px] text-[#888888]">
                        {gp.code} · {gp.duration}
                      </span>
                    </div>
                    <div className="text-[13.5px] text-[#777777] mt-1">{gp.badge}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlanDownload('dl-plan-ee')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#1E3C87] text-[#1E3C87] hover:bg-[#1E3C87] hover:text-white text-[13.5px] transition-colors shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" /> 下载培养方案
                  </button>
                </div>

                <p className="text-[15px] text-[#444444] leading-[1.9] max-w-5xl">{gp.description}</p>

                <div className="text-[14px] text-[#555555] pt-1">
                  <span className="text-[#111111] font-medium">主要研究方向：</span>
                  {gp.directions.join(' ｜ ')}
                </div>
              </article>
            ))}
          </div>

          <div className="bg-[#F6F7FB] border-t-2 border-[#1E3C87] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="text-[19px] font-normal text-[#111111]">查询研究生导师名录与最新招生简章</h3>
              <p className="text-[14px] text-[#666666] mt-1">
                按计算机科学与技术、网络空间安全、电子信息学位点检索导师与研究方向
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/faculty/supervisors"
                className="px-5 py-2.5 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[14px] transition-colors"
              >
                研究生导师库 →
              </Link>
              <a
                href="https://yjs.stdu.edu.cn"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 border border-[#C8D1E6] hover:border-[#1E3C87] text-[#1E3C87] text-[14px] inline-flex items-center gap-1.5 transition-colors bg-white"
              >
                学校研究生学院 <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          3. 教学建设
      ================================================================= */}
      {tab === 'teaching' && (
        <div className="space-y-12">
          <section>
            <h2 className="text-[22px] sm:text-[25px] font-normal text-[#111111]">一流课程与精品课程建设</h2>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-7" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
              {TEACHING_CONSTRUCTION.courses.map((c) => (
                <div key={c.name} className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-6 space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2 text-[13px]">
                    <span className="text-[#1E3C87] font-medium">{c.level}</span>
                    <span className="text-[#888888]">{c.category}</span>
                  </div>
                  <h3 className="text-[19px] font-normal text-[#111111]">{c.name}</h3>
                  <p className="text-[14.5px] text-[#555555] leading-[1.85]">{c.highlight}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[21px] font-normal text-[#111111]">教学成果奖、教材建设与教改成效</h3>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-6" />
            <ul className="divide-y divide-[#EAECEF] border-t border-b border-[#EAECEF] text-[15px] text-[#444444]">
              {TEACHING_CONSTRUCTION.achievements.map((a) => (
                <li key={a} className="py-4 leading-[1.85]">
                  {a}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* =================================================================
          4. 实践教学
      ================================================================= */}
      {tab === 'practice' && (
        <div className="space-y-12">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-[#FAFBFD] border-t-2 border-[#1E3C87] p-6 sm:p-8">
            <div className="lg:col-span-5 overflow-hidden aspect-[16/10] bg-[#EEEEEE]">
              <img
                src="./images/real-prog-contest.jpg"
                alt="石家庄铁道大学信息科学与技术实验中心"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[13.5px] text-[#1E3C87] font-medium">省级实验教学示范中心 · 开放共享</div>
              <h2 className="text-[24px] font-normal text-[#111111]">信息科学与技术实验中心</h2>
              <p className="text-[15px] text-[#444444] leading-[1.9]">
                实验中心面向全院五个本科专业与三个研究生学位点提供集基础验证、综合工程设计、虚拟仿真实验与学科竞赛孵化于一体的现代化实践教学支撑，并联合中国通号、武汉达梦数据库等行业领军企业共建校外实习基地。
              </p>
              <Link
                to="/research/platforms/hebei-vr-center"
                className="inline-block text-[14px] text-[#1E3C87] hover:underline pt-1"
              >
                进入河北省虚拟仿真实验教学中心专题页 →
              </Link>
            </div>
          </section>

          <section>
            <h3 className="text-[21px] font-normal text-[#111111]">专业实验室与算力条件</h3>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-7" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
              {PRACTICE_AND_INNOVATION.labs.map((lab) => (
                <div key={lab.name} className="border-b border-[#E5E8F0] pb-6 space-y-2">
                  <h4 className="text-[18px] font-normal text-[#111111]">{lab.name}</h4>
                  <div className="text-[13.5px] text-[#1E3C87]">配置条件：{lab.capacity}</div>
                  <p className="text-[14.5px] text-[#555555] leading-[1.85]">{lab.usage}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================
          5. 竞赛与创新
      ================================================================= */}
      {tab === 'innovation' && (
        <div className="space-y-12">
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E8F0]">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-[24px] sm:text-[26px] font-normal text-[#111111]">
                学科竞赛与大学生创新创业体系
              </h2>
              <span className="block w-10 h-[3px] bg-[#1E3C87]" />
              <p className="text-[15px] text-[#444444] leading-[1.9]">
                学院实施“一专业多赛项、全员覆盖大创”培养机制，配备指导教师团队与开放实验室，定期开展蓝桥杯、ACM、睿抗机器人、网页设计大赛及网安攻防集训。
              </p>
            </div>
            <Link
              to="/notices/detail/notice-20261220-01"
              className="px-5 py-2.5 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[14px] shrink-0 transition-colors self-start md:self-auto"
            >
              查看网页设计大赛通知 →
            </Link>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {PRACTICE_AND_INNOVATION.competitions.map((comp) => (
              <div key={comp.name} className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-6 space-y-2.5">
                <div className="text-[13px] text-[#1E3C87] font-medium">{comp.level}</div>
                <h3 className="text-[18.5px] font-normal text-[#111111]">{comp.name}</h3>
                <p className="text-[14.5px] text-[#555555] leading-[1.85]">{comp.focus}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* =================================================================
          6. 招生信息（桌面清清爽爽表格 + 手机清晰卡片，零堆砌样式）
      ================================================================= */}
      {tab === 'admission' && (
        <div className="space-y-12">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h2 className="text-[21px] font-normal text-[#111111]">本科招生通道</h2>
                <p className="text-[14.5px] text-[#444444] leading-[1.9]">
                  招收计算机科学与技术、电子信息工程、软件工程、网络工程、数字媒体技术五个工学本科专业。高考改革省份选考科目一般要求物理 + 化学（具体以当年石家庄铁道大学本科招生章程为准）。
                </p>
                <div className="text-[13.5px] text-[#666666] space-y-1 pt-1">
                  <div>学校招生办电话：{COLLEGE_INFO.admissionPhone}</div>
                  <div>信息学院咨询电话：{COLLEGE_INFO.phone}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.stdu.edu.cn"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[14px] transition-colors"
                >
                  石家庄铁道大学招生办公室 <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h2 className="text-[21px] font-normal text-[#111111]">研究生招生通道</h2>
                <p className="text-[14.5px] text-[#444444] leading-[1.9]">
                  招收计算机科学与技术（学硕）、网络空间安全（学硕）及电子信息（专硕）研究生，欢迎全国优秀本科毕业生报考与推免。历年复试线与考试大纲请查阅学校研究生学院官网。
                </p>
                <div className="text-[13.5px] text-[#666666] space-y-1 pt-1">
                  <div>招生学位点：计算机科学与技术 / 网络空间安全 / 电子信息</div>
                  <div>信息学院研招咨询：{COLLEGE_INFO.phone}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://yjs.stdu.edu.cn"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[14px] transition-colors"
                >
                  学校研究生学院官网 <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/faculty/supervisors"
                  className="inline-flex items-center px-5 py-2.5 border border-[#C8D1E6] hover:border-[#1E3C87] bg-white text-[#1E3C87] text-[14px] transition-colors"
                >
                  联系研究生导师 →
                </Link>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-[21px] font-normal text-[#111111]">本科专业选考科目参考表</h3>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-6" />

            {/* Mobile Card View (< md) */}
            <div className="md:hidden divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
              {UNDERGRAD_MAJORS.map((m) => (
                <div key={m.code} className="py-4 space-y-1.5 text-[14px]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-medium text-[#111111] text-[16px]">{m.name}</span>
                    <span className="text-[13px] font-num text-[#777777]">{m.code}</span>
                  </div>
                  <div className="text-[#555555]">学制学位：{m.duration}</div>
                  <div className="text-[#1E3C87]">选考要求：物理 + 化学（以招办为准）</div>
                  <div className="pt-1">
                    <a
                      href="https://www.stdu.edu.cn"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1E3C87] hover:underline inline-flex items-center gap-1 text-[13px]"
                    >
                      招办官方分数线查询 <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View (>= md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[15px] border-collapse">
                <thead>
                  <tr className="border-t-2 border-t-[#1E3C87] border-b border-b-[#DCE0EC] bg-[#FAFBFD] text-[#555555]">
                    <th className="py-3.5 px-4 font-medium whitespace-nowrap">专业代码</th>
                    <th className="py-3.5 px-4 font-medium whitespace-nowrap">专业名称</th>
                    <th className="py-3.5 px-4 font-medium whitespace-nowrap">学制与学位</th>
                    <th className="py-3.5 px-4 font-medium whitespace-nowrap">推荐选考科目要求</th>
                    <th className="py-3.5 px-4 font-medium whitespace-nowrap">历年分数线</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAECEF] border-b border-[#EAECEF]">
                  {UNDERGRAD_MAJORS.map((m) => (
                    <tr key={m.code} className="hover:bg-[#FAFBFD] transition-colors">
                      <td className="py-4 px-4 font-num text-[#666666] whitespace-nowrap">{m.code}</td>
                      <td className="py-4 px-4 font-medium text-[#111111] whitespace-nowrap">{m.name}</td>
                      <td className="py-4 px-4 text-[#555555] whitespace-nowrap">{m.duration}</td>
                      <td className="py-4 px-4 text-[#1E3C87]">物理 + 化学（以招办为准）</td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <a
                          href="https://www.stdu.edu.cn"
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#1E3C87] hover:underline inline-flex items-center gap-1"
                        >
                          招办官方查询 <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </SubPageLayout>
  );
};
