import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import { STUDENT_DATA } from '../data/researchAndCampusData';
import { SubPageLayout } from '../components/SubPageLayout';

export const StudentPage: React.FC = () => {
  const { tab = 'dynamics' } = useParams();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'student')!;

  return (
    <SubPageLayout section={section} activeSubId={tab}>
      {/* =================================================================
          1. 学工动态
      ================================================================= */}
      {tab === 'dynamics' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {STUDENT_DATA.dynamics.map((item) => (
            <div
              key={item.title}
              className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <Link
                to="/notices/college"
                className="text-[16px] sm:text-[17px] font-normal text-[#111111] hover:text-[#1E3C87] leading-snug transition-colors"
              >
                {item.title}
              </Link>
              <span className="font-num text-[13.5px] text-[#888888] shrink-0">{item.date}</span>
            </div>
          ))}
        </div>
      )}

      {/* =================================================================
          2. 就业服务
      ================================================================= */}
      {tab === 'career' && (
        <div className="space-y-12">
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E8F0]">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-[24px] sm:text-[26px] font-normal text-[#111111]">
                精准就业服务与访企拓岗
              </h2>
              <span className="block w-10 h-[3px] bg-[#1E3C87]" />
              <p className="text-[15px] text-[#555555] leading-[1.9]">
                打通校内就业指导中心与学院专场招聘通道，深化铁路行业与信息领军企业合作，助力毕业生高质量充分就业。
              </p>
            </div>
            <a
              href="https://stdu.zhihui.jiuyeqiao.cn"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[14px] shrink-0 transition-colors self-start md:self-auto"
            >
              学校就业指导中心官网 <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STUDENT_DATA.career.highlights.map((h) => (
              <div key={h.label} className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-6 space-y-2">
                <div className="text-[13px] text-[#777777]">{h.label}</div>
                <div className="text-[19px] font-normal text-[#1E3C87]">{h.value}</div>
                <p className="text-[14px] text-[#555555] leading-[1.8]">{h.desc}</p>
              </div>
            ))}
          </section>

          <section className="space-y-5">
            <h3 className="text-[21px] font-normal text-[#111111]">近期重点专场招聘与校招资讯</h3>
            <span className="block w-10 h-[3px] bg-[#1E3C87]" />
            <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
              {STUDENT_DATA.career.jobs.map((job) => (
                <div
                  key={job.company}
                  className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="text-[18px] font-normal text-[#111111]">{job.company}</div>
                    <div className="text-[14.5px] text-[#444444]">招聘岗位：{job.position}</div>
                    <div className="text-[13.5px] text-[#888888]">
                      地点：{job.location} ｜ 截止：{job.deadline}
                    </div>
                  </div>
                  <a
                    href="https://stdu.zhihui.jiuyeqiao.cn"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-[#1E3C87] text-[#1E3C87] hover:bg-[#1E3C87] hover:text-white text-[13.5px] shrink-0 self-start sm:self-center transition-colors"
                  >
                    前往网申 →
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================
          3. 团学组织
      ================================================================= */}
      {tab === 'organizations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {STUDENT_DATA.organizations.map((org, idx) => (
            <div key={org.name} className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-6 sm:p-7 space-y-2.5">
              <div className="font-num text-[13.5px] text-[#888888]">0{idx + 1}</div>
              <h3 className="text-[19px] font-normal text-[#111111]">{org.name}</h3>
              <p className="text-[14.5px] text-[#555555] leading-[1.85]">{org.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* =================================================================
          4. 优秀学子
      ================================================================= */}
      {tab === 'scholars' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {STUDENT_DATA.scholars.map((sc) => (
            <div key={sc.category} className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-6 sm:p-7 space-y-2.5">
              <div className="text-[13px] text-[#1E3C87] font-medium">{sc.category}</div>
              <h3 className="text-[20px] font-normal text-[#111111]">{sc.title}</h3>
              <p className="text-[14.5px] text-[#555555] leading-[1.85]">{sc.summary}</p>
            </div>
          ))}
        </div>
      )}

      {/* =================================================================
          5. 校友风采（“王复员校友奖学金”捐赠鸣谢专题）
      ================================================================= */}
      {tab === 'alumni' && (
        <div className="space-y-12">
          <section className="bg-[#F6F7FB] border-t-2 border-[#1E3C87] p-7 sm:p-10 space-y-5">
            <div className="text-[13.5px] text-[#1E3C87] font-medium">校友捐赠鸣谢专题</div>
            <h2 className="text-[24px] sm:text-[28px] font-normal text-[#111111]">
              “{STUDENT_DATA.alumni.scholarship.name}”捐赠鸣谢
            </h2>
            <p className="text-[15.5px] text-[#444444] leading-[1.95] max-w-4xl">
              {STUDENT_DATA.alumni.scholarship.description}
            </p>
            <div className="pt-4 border-t border-[#E2E6F0] flex flex-wrap items-center justify-between gap-3 text-[14px]">
              <span className="text-[#555555]">{STUDENT_DATA.alumni.scholarship.impact}</span>
              <Link to="/notices/publicity" className="text-[#1E3C87] hover:underline">
                查看本年度评定公示 →
              </Link>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STUDENT_DATA.alumni.directions.map((dir, idx) => (
              <div key={dir.area} className="border-t border-[#DCE0EC] pt-5 space-y-2.5">
                <div className="font-num text-[13.5px] text-[#888888]">0{idx + 1}</div>
                <h3 className="text-[18.5px] font-normal text-[#111111]">{dir.area}</h3>
                <p className="text-[14.5px] text-[#555555] leading-[1.85]">{dir.desc}</p>
              </div>
            ))}
          </section>
        </div>
      )}
    </SubPageLayout>
  );
};
