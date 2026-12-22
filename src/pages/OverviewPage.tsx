import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { MAIN_NAVIGATION } from '../data/navigation';
import {
  COLLEGE_INFO,
  DEPARTMENTS,
  EMBLEM_INTERPRETATION,
  FACULTY_DIRECTORY,
  HISTORY_TIMELINE,
} from '../data/collegeData';
import { useApp } from '../context/AppContext';
import { SubPageLayout } from '../components/SubPageLayout';
import { IstLogoMark, StduUniversityEmblem } from '../components/BrandEmblem';

export const OverviewPage: React.FC = () => {
  const { tab = 'intro' } = useParams();
  const { leaders } = useApp();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'overview')!;

  return (
    <SubPageLayout section={section} activeSubId={tab}>
      {/* =================================================================
          1. 学院简介（清华学校概况同款纯文字排版 + 简洁数据带 + 历史沿革）
      ================================================================= */}
      {tab === 'intro' && (
        <div className="space-y-14 sm:space-y-16">
          {/* Editorial Intro Prose */}
          <section className="max-w-4xl">
            <h2 className="text-[24px] sm:text-[28px] font-normal text-[#111111]">
              石家庄铁道大学信息科学与技术学院简介
            </h2>
            <span className="block w-11 h-[3px] bg-[#1E3C87] mt-3.5 mb-7" />

            <div className="space-y-5 text-[15.5px] sm:text-[16px] leading-[2.0] text-[#333333]">
              <p>
                石家庄铁道大学信息科学与技术学院已有 40 年办学历史。自 1986 年起招收计算机技术专科生，1994 年起招收计算机科学与技术本科生；2007 年组建成立计算机与信息工程分院，2010 年伴随学校更名为石家庄铁道大学，正式更名为信息科学与技术学院，并成为学校首批二级学院综合改革试点单位。
              </p>
              <p>
                学院现设“五系一中心”（计算机科学与技术系、电子信息工程系、软件工程系、网络工程与技术系、数字媒体技术系、信息科学与技术实验中心），其中计算机科学与技术、电子信息工程获批国家级一流本科专业建设点，软件工程获批河北省一流本科专业建设点，并积极布局人工智能专业方向；拥有计算机科学与技术、网络空间安全 2 个一级学科硕士学位授权点及电子信息专业学位硕士点，计算机应用技术为河北省重点学科。现在校本科生 2005 人，全日制硕士研究生 356 人。
              </p>
              <p>
                学院现有教职工 90 余名（专任教师 73 人、教授 19 人、副教授 27 人、博士学位 55 人、博导 10 人、硕导 71 人），拥有中国工程院院士 1 名及多名省部级高层次人才。近五年承担国家级、省部级、铁路行业及地方企业科研项目 300 余项，科研经费突破 8000 余万元，实现发明专利转化 300 余万元；实验中心固定资产 5600 余万元，建有五大省部级科研教学平台，与中国人民解放军陆军工程大学、北京全路通信信号研究设计院、河北省建设信息中心、武汉达梦数据库及北京交通大学等深度协同共建。
              </p>
            </div>
          </section>

          {/* Clean Tsinghua Typographic Key Figures Strip */}
          <section className="border-y border-[#E5E8F0] py-9 grid grid-cols-2 sm:grid-cols-5 gap-6 sm:gap-0 sm:divide-x sm:divide-[#E5E8F0] text-center">
            {[
              { value: '1986', label: '建系溯源年份' },
              { value: '90+', label: '教职工（院士1名）' },
              { value: '2005', label: '在校本科生' },
              { value: '356', label: '全日制硕士生' },
              { value: '8000万+', label: '近五年科研经费' },
            ].map((item) => (
              <div key={item.label} className="px-4">
                <div className="font-num text-[32px] sm:text-[38px] font-normal text-[#1E3C87] leading-none">
                  {item.value}
                </div>
                <div className="text-[13.5px] text-[#666666] mt-2.5">{item.label}</div>
              </div>
            ))}
          </section>

          {/* Clean Editorial Timeline (1986 — 2026) */}
          <section>
            <h3 className="text-[22px] sm:text-[25px] font-normal text-[#111111]">发展脉络（1986 — 2026）</h3>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-8" />

            <div className="divide-y divide-[#EAECEF] border-t border-b border-[#EAECEF]">
              {HISTORY_TIMELINE.map((node) => (
                <div
                  key={node.year}
                  className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-2 flex items-baseline gap-3">
                    <span className="font-num text-[28px] sm:text-[32px] font-normal text-[#1E3C87] leading-none">
                      {node.year}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <h4 className="text-[17px] font-medium text-[#1A1A1A]">{node.title}</h4>
                    <div className="text-[13px] text-[#888888] mt-1">{node.tag}</div>
                  </div>
                  <p className="md:col-span-7 text-[15px] text-[#555555] leading-[1.85]">
                    {node.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Dual-Emblem Interpretation on Quiet Mist Surface */}
          <section className="bg-[#F6F7FB] border-t-2 border-[#1E3C87] p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="flex items-center justify-center gap-7">
                  <div className="flex flex-col items-center gap-2.5">
                    <StduUniversityEmblem className="w-20 h-20" />
                    <span className="text-[13px] text-[#555555]">石家庄铁道大学校徽</span>
                  </div>
                  <div className="flex flex-col items-center gap-2.5">
                    <IstLogoMark className="w-20 h-20" />
                    <span className="text-[13px] text-[#555555]">信息学院院徽</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <h3 className="text-[20px] sm:text-[22px] font-normal text-[#111111]">
                  {EMBLEM_INTERPRETATION.title}
                </h3>
                <p className="text-[14.5px] text-[#555555] leading-[1.9]">{EMBLEM_INTERPRETATION.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-3 border-t border-[#E2E6F0]">
                  {EMBLEM_INTERPRETATION.elements.map((el) => (
                    <div key={el.name}>
                      <div className="text-[14.5px] font-medium text-[#1E3C87]">{el.name}</div>
                      <p className="text-[13.5px] text-[#666666] mt-1.5 leading-[1.75]">{el.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================
          2. 现任领导（清华 xrld.htm 报刊级人物名录排版，无多余提示框与彩色胶囊）
      ================================================================= */}
      {tab === 'leaders' && (
        <div className="divide-y divide-[#E5E8F0] border-t border-b border-[#E5E8F0]">
          {leaders.map((leader) => {
            const matchedFaculty = FACULTY_DIRECTORY.find((f) => f.name === leader.name);
            return (
              <article
                key={leader.id}
                className="py-8 sm:py-10 flex flex-col sm:flex-row gap-6 sm:gap-9 items-start"
              >
                {/* Standard 3:4 Portrait */}
                <div className="w-[126px] sm:w-[144px] shrink-0">
                  <div className="aspect-[3/4] w-full overflow-hidden border border-[#E2E6F0] bg-[#F4F6FA]">
                    {leader.photo ? (
                      <img
                        src={leader.photo}
                        alt={`${leader.name}（${leader.role}）`}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#1B3476] text-white text-3xl font-normal flex items-center justify-center">
                        {leader.name.slice(0, 1)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Editorial Biography */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pb-3.5 border-b border-[#EEF0F5]">
                    <h2 className="text-[23px] sm:text-[25px] font-normal text-[#111111]">
                      {leader.name}
                    </h2>
                    <span className="text-[15.5px] text-[#1E3C87] font-medium">{leader.role}</span>
                    {leader.title && (
                      <span className="text-[14px] text-[#777777]">{leader.title}</span>
                    )}
                  </div>

                  <div className="mt-4 space-y-3 text-[15px] text-[#444444] leading-[1.9]">
                    <p>
                      <span className="text-[#111111] font-medium">工作分工：</span>
                      {leader.responsibilities}
                    </p>
                    <p>
                      <span className="text-[#111111] font-medium">个人简介：</span>
                      {leader.research}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#F2F4F8] flex flex-wrap items-center justify-between gap-3 text-[13.5px] text-[#777777]">
                    <span>
                      办公地点：{leader.office} ｜ 联系电话：{leader.contact}
                    </span>
                    <div className="flex items-center gap-5">
                      {matchedFaculty && (
                        <Link
                          to={`/faculty/profile/${matchedFaculty.id}`}
                          className="text-[#1E3C87] hover:underline"
                        >
                          教师个人主页 →
                        </Link>
                      )}
                      <Link to="/mailbox" className="text-[#1E3C87] hover:underline">
                        在线信箱联系 →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* =================================================================
          3. 机构设置（清华院系设置同款清晰双栏细线排布）
      ================================================================= */}
      {tab === 'departments' && (
        <div className="space-y-10">
          <div className="max-w-3xl">
            <h2 className="text-[24px] sm:text-[26px] font-normal text-[#111111]">
              “五系一中心”教学与科研基层组织
            </h2>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-4" />
            <p className="text-[15px] text-[#555555] leading-[1.85]">
              学院按学科逻辑设立五个教学科研系与一个综合实验中心，支撑本硕贯通的新工科人才培养与科研攻关。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {DEPARTMENTS.map((dept, idx) => (
              <div
                key={dept.id}
                className="border-t-2 border-[#1E3C87] bg-[#FAFBFD] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <span className="text-[13px] text-[#1E3C87] font-medium">
                      0{idx + 1} · {dept.type}
                    </span>
                    <span className="text-[13px] text-[#777777]">{dept.tag}</span>
                  </div>
                  <h3 className="text-[20px] font-normal text-[#111111]">{dept.name}</h3>
                  <p className="text-[14.5px] text-[#555555] leading-[1.85] mt-3">{dept.summary}</p>
                </div>

                <ul className="mt-5 pt-4 border-t border-[#E6E9F2] space-y-1.5">
                  {dept.highlights.map((hl) => (
                    <li key={hl} className="text-[13.5px] text-[#444444] flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-[#1E3C87] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================
          4. 联系我们（简洁报刊式信息表 + 右侧信箱引导）
      ================================================================= */}
      {tab === 'contact' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-[24px] font-normal text-[#111111]">联系信息科学与技术学院</h2>
            <span className="block w-10 h-[3px] bg-[#1E3C87] mt-3 mb-7" />

            <dl className="divide-y divide-[#EAECEF] border-t border-b border-[#EAECEF] text-[15px]">
              {[
                { label: '通信地址', value: `${COLLEGE_INFO.address}（邮编：${COLLEGE_INFO.postcode}）` },
                { label: '办公地点', value: COLLEGE_INFO.officeBuilding },
                {
                  label: '联系电话',
                  value: `学院综合与招生咨询：${COLLEGE_INFO.phone} ｜ 学校本科招办：${COLLEGE_INFO.admissionPhone}`,
                },
                { label: '电子邮箱', value: COLLEGE_INFO.email },
                { label: '接待时间', value: COLLEGE_INFO.officeHours },
              ].map((row) => (
                <div key={row.label} className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                  <dt className="sm:col-span-3 text-[#777777]">{row.label}</dt>
                  <dd className="sm:col-span-9 text-[#222222] leading-relaxed">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F6F7FB] border-t-2 border-[#1E3C87] p-7 space-y-3.5">
              <h3 className="text-[19px] font-normal text-[#111111]">院长、书记在线信箱</h3>
              <p className="text-[14.5px] text-[#555555] leading-[1.85]">
                如果您对学院教学培养、科研合作、招生就业或日常管理服务有任何意见与建议，可通过在线信箱提交，系统将生成专属回执码以便追踪办理进度。
              </p>
              <div className="pt-1">
                <Link
                  to="/mailbox"
                  className="inline-flex items-center px-5 py-2.5 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[14px] transition-colors"
                >
                  前往院长、书记信箱 →
                </Link>
              </div>
            </div>

            <div className="border border-[#E5E8F0] p-7 space-y-2.5">
              <h3 className="text-[17px] font-medium text-[#111111]">校园区位与交通</h3>
              <p className="text-[14px] text-[#444444]">石家庄铁道大学（校本部）· 河北省石家庄市长安区北二环东路17号</p>
              <p className="text-[13.5px] text-[#666666] leading-[1.8]">
                从石家庄站、石家庄北站及石家庄东站均可便捷换乘地铁或公交抵达北二环东路校区正门。
              </p>
            </div>
          </div>
        </div>
      )}
    </SubPageLayout>
  );
};
