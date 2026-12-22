import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Home,
  Mail,
  MapPin,
} from 'lucide-react';
import { FACULTY_DIRECTORY } from '../data/collegeData';

/**
 * 学院教师个人主页布局：
 * - 左侧固定学者名片（标准3:4肖像照、职称职务、系部、导师资格、办公地点与邮箱、外部学术主页）
 * - 右侧清晰学术档案（个人简介、教育与工作经历、研究方向、主讲课程、科研项目与代表性成果、学术兼职、研究生招生说明）
 */
export const FacultyDetailPage: React.FC = () => {
  const { id } = useParams();
  const currentIndex = FACULTY_DIRECTORY.findIndex((f) => f.id === id);
  const faculty = currentIndex >= 0 ? FACULTY_DIRECTORY[currentIndex] : FACULTY_DIRECTORY[0];

  const prevFaculty = currentIndex > 0 ? FACULTY_DIRECTORY[currentIndex - 1] : null;
  const nextFaculty =
    currentIndex >= 0 && currentIndex < FACULTY_DIRECTORY.length - 1
      ? FACULTY_DIRECTORY[currentIndex + 1]
      : null;

  const sameDeptFaculty = FACULTY_DIRECTORY.filter(
    (f) => f.department === faculty.department && f.id !== faculty.id
  );

  return (
    <div className="min-h-[75vh] bg-white dark:bg-slate-950">
      {/* Full-Bleed Photo Header */}
      <section className="relative w-full h-[250px] sm:h-[310px] xl:h-[340px] overflow-hidden bg-[#13224B] text-white">
        <img
          src="./images/stdu-longshan-sunset.jpg"
          alt={faculty.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,20,42,0.58) 0%, rgba(16,28,58,0.40) 48%, rgba(12,22,48,0.84) 100%)',
          }}
        />
        <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 sm:px-6 pb-8 sm:pb-11 pt-[88px] xl:pt-[124px] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <nav aria-label="面包屑导航" className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/75 mb-3">
              <Link to="/" className="hover:text-white transition-colors">
                首页
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-55" />
              <Link to="/faculty/stats" className="hover:text-white transition-colors">
                师资队伍
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-55" />
              <Link to="/faculty/directory" className="hover:text-white transition-colors">
                教师名录
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-55" />
              <span className="text-white">{faculty.name}</span>
            </nav>

            <h1 className="text-[28px] sm:text-[38px] font-normal tracking-wide leading-tight">{faculty.name}</h1>
            <span className="block w-10 h-[3px] bg-[#DF9A36] mt-3 mb-2.5" />
            <p className="text-[14px] sm:text-[15px] text-white/85">
              {faculty.department} ｜{' '}
              {faculty.position && faculty.position !== faculty.title
                ? faculty.position.includes(faculty.title)
                  ? faculty.position
                  : `${faculty.title} · ${faculty.position}`
                : faculty.title}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start md:self-end">
            <Link
              to="/faculty/directory"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-[13px] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> 返回教师名录
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-[13px] transition-colors"
            >
              <Home className="w-3.5 h-3.5" /> 学院首页
            </Link>
          </div>
        </div>
      </section>

      {/* Main Two-Column Academic Profile Layout */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sticky Profile Card */}
        <aside className="lg:col-span-3 lg:sticky lg:top-[175px] space-y-5">
          <div className="border border-[#E5E8F0] dark:border-slate-800 bg-[#FAFBFD] dark:bg-slate-900 p-6 space-y-5">
            {/* Portrait */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[156px] aspect-[3/4] overflow-hidden border border-[#DCDFE8] dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                {faculty.photo ? (
                  <img
                    src={faculty.photo}
                    alt={`${faculty.name}（${faculty.title}）`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-b from-[#1E3572] to-[#122048] text-white flex flex-col items-center justify-center gap-2">
                    <span className="text-4xl font-normal tracking-widest">{faculty.name.slice(0, 1)}</span>
                    <span className="text-[11px] text-white/65 tracking-widest">STDU · SIST</span>
                  </div>
                )}
              </div>

              <h2 className="text-xl font-bold text-[#222222] dark:text-white mt-4">{faculty.name}</h2>
              <div className="text-xs text-[#243E8E] dark:text-sky-400 font-medium mt-1">
                {faculty.title} · {faculty.degree}
                {faculty.position ? ` ｜ ${faculty.position}` : ''}
              </div>

              {faculty.supervisorType && faculty.supervisorType.length > 0 && (
                <div className="flex flex-wrap justify-center gap-1.5 mt-3">
                  {faculty.supervisorType.map((st) => (
                    <span
                      key={st}
                      className="px-2.5 py-0.5 text-[11px] bg-[#EEF2FA] dark:bg-sky-950 text-[#243E8E] dark:text-sky-300 font-medium"
                    >
                      {st}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Contact & Basic Meta */}
            <div className="pt-4 border-t border-[#E5E8F0] dark:border-slate-800 space-y-3 text-[14px] text-[#555555] dark:text-slate-300">
              <div className="flex items-start gap-2.5">
                <Briefcase className="w-4 h-4 text-[#243E8E] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#888888]">所属系部：</span>
                  <span className="text-[#222222] dark:text-white">{faculty.department}</span>
                </div>
              </div>

              {faculty.degreePrograms && faculty.degreePrograms.length > 0 && (
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 text-[#243E8E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#888888]">招生学位点：</span>
                    <span className="text-[#222222] dark:text-white">
                      {faculty.degreePrograms.join('、')}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#243E8E] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#888888]">办公地点：</span>
                  <span className="text-[#222222] dark:text-white">{faculty.office}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#243E8E] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#888888]">电子邮箱：</span>
                  <span className="text-[#222222] dark:text-white">{faculty.email}</span>
                </div>
              </div>
            </div>

            {/* Action Links */}
            <div className="pt-4 border-t border-[#E5E8F0] dark:border-slate-800 space-y-2.5">
              {faculty.homepageUrl && (
                <a
                  href={faculty.homepageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 bg-[#243E8E] hover:bg-[#192E6E] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>
                    {faculty.homepageUrl.includes('scholat')
                      ? '访问学者网个人主页'
                      : faculty.homepageUrl.includes('yjs.stdu')
                        ? '查看研究生院导师主页'
                        : '查看学院官网档案页'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <Link
                to="/education/graduate"
                className="w-full py-2 px-4 border border-[#D4D9E6] dark:border-slate-700 hover:border-[#243E8E] text-[#243E8E] dark:text-sky-300 text-xs font-medium flex items-center justify-center gap-1 transition-colors bg-white dark:bg-slate-900"
              >
                查看研究生招生与学位点 →
              </Link>
            </div>
          </div>

          {/* Same Department Quick Switch */}
          {sameDeptFaculty.length > 0 && (
            <div className="border border-[#E5E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <div className="text-sm font-medium text-[#222222] dark:text-white pb-3 border-b border-[#EEEEEE] dark:border-slate-800">
                {faculty.department} · 其他教师
              </div>
              <div className="divide-y divide-[#F0F0F0] dark:divide-slate-800 mt-1">
                {sameDeptFaculty.slice(0, 8).map((peer) => (
                  <Link
                    key={peer.id}
                    to={`/faculty/profile/${peer.id}`}
                    className="py-2.5 flex items-center justify-between text-xs sm:text-sm text-[#444444] dark:text-slate-300 hover:text-[#243E8E] transition-colors"
                  >
                    <span>
                      {peer.name}
                      <span className="text-[#999999] ml-1.5 text-xs">({peer.title})</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#BBBBBB]" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Right Academic Dossier */}
        <article className="lg:col-span-9 space-y-9">
          {/* 1. 个人简介 */}
          <section>
            <h2 className="text-[22px] font-normal text-[#222222] dark:text-white">个人简介</h2>
            <span className="block w-10 h-[3px] bg-[#243E8E] mt-2 mb-4" />
            <p className="text-[15.5px] sm:text-[16px] text-[#333333] dark:text-slate-300 leading-[1.95]">
              {faculty.bio}
            </p>
          </section>

          {/* 2. 研究方向 */}
          <section className="pt-8 border-t border-[#EEEEEE] dark:border-slate-800">
            <h2 className="text-[20px] font-normal text-[#222222] dark:text-white">主要研究方向</h2>
            <span className="block w-10 h-[3px] bg-[#243E8E] mt-2 mb-5" />
            <div className="flex flex-wrap gap-2.5">
              {faculty.researchAreas.map((area) => (
                <span
                  key={area}
                  className="px-3.5 py-1.5 bg-[#F4F6FB] dark:bg-slate-900 border border-[#E2E7F3] dark:border-slate-700 text-sm text-[#243E8E] dark:text-sky-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </section>

          {/* 3. 教育与工作经历（若公开信息可核验） */}
          {faculty.education && faculty.education.length > 0 && (
            <section className="pt-8 border-t border-[#EEEEEE] dark:border-slate-800">
              <h2 className="text-[20px] font-normal text-[#222222] dark:text-white">教育与访学经历</h2>
              <span className="block w-10 h-[3px] bg-[#243E8E] mt-2 mb-5" />
              <ul className="space-y-2.5 text-[14.5px] text-[#444444] dark:text-slate-300">
                {faculty.education.map((edu) => (
                  <li key={edu} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 bg-[#243E8E] mt-2 shrink-0" />
                    <span>{edu}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 4. 主讲课程 */}
          {faculty.courses && faculty.courses.length > 0 && (
            <section className="pt-8 border-t border-[#EEEEEE] dark:border-slate-800">
              <h2 className="text-[20px] font-normal text-[#222222] dark:text-white">主讲课程</h2>
              <span className="block w-10 h-[3px] bg-[#243E8E] mt-2 mb-5" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {faculty.courses.map((course) => (
                  <div
                    key={course}
                    className="flex items-center gap-2.5 px-4 py-3 bg-[#FAFBFD] dark:bg-slate-900 border-l-2 border-[#243E8E] text-sm text-[#333333] dark:text-slate-200"
                  >
                    <BookOpen className="w-4 h-4 text-[#243E8E] shrink-0" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. 科研项目与代表性成果 */}
          {((faculty.projects && faculty.projects.length > 0) ||
            (faculty.publications && faculty.publications.length > 0)) && (
            <section className="pt-8 border-t border-[#EEEEEE] dark:border-slate-800">
              <h2 className="text-[20px] font-normal text-[#222222] dark:text-white">科研项目与代表性成果</h2>
              <span className="block w-10 h-[3px] bg-[#243E8E] mt-2 mb-5" />
              <div className="space-y-5">
                {faculty.projects && faculty.projects.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-[#222222] dark:text-white mb-2.5">主持及参与项目</h3>
                    <ul className="space-y-2 text-[14.5px] text-[#444444] dark:text-slate-300 leading-relaxed">
                      {faculty.projects.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-[#243E8E] mt-2 shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {faculty.publications && faculty.publications.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-[#222222] dark:text-white mb-2.5">论文、专著与获奖情况</h3>
                    <ul className="space-y-2 text-[14.5px] text-[#444444] dark:text-slate-300 leading-relaxed">
                      {faculty.publications.map((pub) => (
                        <li key={pub} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-[#D9C064] mt-2 shrink-0" />
                          <span>{pub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 6. 荣誉称号与学术兼职 */}
          <section className="pt-8 border-t border-[#EEEEEE] dark:border-slate-800">
            <h2 className="text-[20px] font-normal text-[#222222] dark:text-white">荣誉称号与学术兼职</h2>
            <span className="block w-10 h-[3px] bg-[#243E8E] mt-2 mb-5" />
            <ul className="space-y-2.5 text-[14.5px] text-[#444444] dark:text-slate-300">
              {[...faculty.honors, ...(faculty.socialRoles || [])]
                .filter((v, i, arr) => arr.indexOf(v) === i)
                .map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 bg-[#243E8E] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
            </ul>
          </section>

          {/* 7. 研究生招生说明 */}
          {faculty.admissionNote && (
            <section className="pt-8 border-t border-[#EEEEEE] dark:border-slate-800">
              <div className="bg-[#F4F6FB] dark:bg-slate-900 border-l-[3px] border-[#243E8E] p-6 space-y-3">
                <h2 className="text-base font-semibold text-[#222222] dark:text-white">研究生招生说明</h2>
                <p className="text-sm text-[#555555] dark:text-slate-300 leading-relaxed">
                  {faculty.admissionNote}
                </p>
                <div className="flex flex-wrap gap-5 pt-1 text-xs">
                  <a
                    href="https://yjs.stdu.edu.cn"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#243E8E] dark:text-sky-400 font-medium hover:underline"
                  >
                    石家庄铁道大学研究生学院官网 <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/faculty/supervisors"
                    className="text-[#243E8E] dark:text-sky-400 font-medium hover:underline"
                  >
                    返回研究生导师名录 →
                  </Link>
                </div>
              </div>
            </section>
          )}

          {/* Prev / Next Faculty Navigation */}
          <div className="pt-8 border-t border-[#E5E8F0] dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevFaculty ? (
              <Link
                to={`/faculty/profile/${prevFaculty.id}`}
                className="group p-4 border border-[#E5E8F0] dark:border-slate-800 hover:border-[#243E8E] transition-colors flex items-center gap-3"
              >
                <ArrowLeft className="w-4 h-4 text-[#999999] group-hover:text-[#243E8E] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] text-[#999999]">上一位教师</div>
                  <div className="text-sm font-medium text-[#222222] dark:text-white group-hover:text-[#243E8E] truncate">
                    {prevFaculty.name}（{prevFaculty.title}）
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextFaculty && (
              <Link
                to={`/faculty/profile/${nextFaculty.id}`}
                className="group p-4 border border-[#E5E8F0] dark:border-slate-800 hover:border-[#243E8E] transition-colors flex items-center justify-end gap-3 text-right"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-[#999999]">下一位教师</div>
                  <div className="text-sm font-medium text-[#222222] dark:text-white group-hover:text-[#243E8E] truncate">
                    {nextFaculty.name}（{nextFaculty.title}）
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#999999] group-hover:text-[#243E8E] shrink-0" />
              </Link>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};
