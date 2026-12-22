import { MAIN_NAVIGATION } from '../data/navigation';
import {
  DEPARTMENTS,
  FACULTY_DIRECTORY,
  GRADUATE_PROGRAMS,
  PRACTICE_AND_INNOVATION,
  TEACHING_CONSTRUCTION,
  UNDERGRAD_MAJORS,
} from '../data/collegeData';
import {
  ACADEMIC_EXCHANGES,
  COOPERATION_PARTNERS,
  PARTY_DATA,
  RESEARCH_PLATFORMS,
  RESEARCH_TEAMS,
  STUDENT_DATA,
} from '../data/researchAndCampusData';
import {
  ANNUAL_REPORTS,
  REGULATIONS_LIST,
  SERVICE_GUIDES,
} from '../data/noticesAndDisclosureData';
import { CollegeLeader, DownloadResource, NoticeItem } from '../types';

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: '栏目直达' | '新闻与通知' | '师资与领导' | '科研平台' | '专业与竞赛' | '办事与下载';
  path: string;
  keywords: string;
}

/**
 * 全站统一检索索引（页眉实时联想下拉框 + 全站弹窗搜索共用同一套完整索引）
 */
export function buildFullSearchIndex(
  notices: NoticeItem[],
  downloads: DownloadResource[],
  leaders: CollegeLeader[]
): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  // 1. 全部新闻、通知公告、公示与会议预告（每条均直达对应图文详情页 /notices/detail/:id，实时联动 CMS）
  notices.forEach((n) => {
    items.push({
      id: `notice-${n.id}`,
      title: n.title,
      subtitle: `${n.date} · ${n.department} · ${n.summary}`,
      category: '新闻与通知',
      path: `/notices/detail/${n.id}`,
      keywords: `${n.title} ${n.category} ${n.department} ${n.summary} ${n.content.join(' ')} ${n.location || ''}`,
    });
  });

  // 3. 现任领导（实时联动 CMS）
  leaders.forEach((l) => {
    items.push({
      id: `leader-${l.id}`,
      title: `${l.name}（${l.role}）`,
      subtitle: `${l.title} · ${l.responsibilities}`,
      category: '师资与领导',
      path: '/overview/leaders',
      keywords: `${l.name} ${l.role} ${l.title} ${l.responsibilities} ${l.research} 现任领导 学院领导 党委书记 院长 副院长`,
    });
  });

  // 4. 全部教师个人主页（直达 /faculty/profile/:id）
  FACULTY_DIRECTORY.forEach((f) => {
    items.push({
      id: `fac-${f.id}`,
      title: `${f.name}（${f.title}${f.position ? ` · ${f.position}` : ''}）`,
      subtitle: `${f.department} · 研究方向：${f.researchAreas.join('、')}`,
      category: '师资与领导',
      path: `/faculty/profile/${f.id}`,
      keywords: [
        f.name,
        f.enName || '',
        f.title,
        f.position || '',
        f.department,
        f.researchAreas.join(' '),
        f.honors.join(' '),
        f.bio,
        (f.courses || []).join(' '),
        (f.projects || []).join(' '),
        (f.publications || []).join(' '),
        (f.degreePrograms || []).join(' '),
        (f.supervisorType || []).join(' '),
        '教师 导师 个人主页 师资',
      ].join(' '),
    });
  });

  // 5. 五大科研平台 + 科研团队 + 学术交流 + 合作共建
  RESEARCH_PLATFORMS.forEach((p) => {
    items.push({
      id: `plat-${p.slug}`,
      title: p.name,
      subtitle: `${p.level} · ${p.tagline}`,
      category: '科研平台',
      path: `/research/platforms/${p.slug}`,
      keywords: `${p.name} ${p.shortName} ${p.level} ${p.tagline} ${p.overview} ${p.directions.join(' ')} ${p.facilities.join(' ')}`,
    });
  });
  RESEARCH_TEAMS.forEach((t, idx) => {
    items.push({
      id: `team-${idx}`,
      title: `科研团队：${t.name}`,
      subtitle: `负责人：${t.lead} · ${t.focus}`,
      category: '科研平台',
      path: '/research/teams',
      keywords: `${t.name} ${t.lead} ${t.focus} ${t.platform} 科研团队`,
    });
  });
  ACADEMIC_EXCHANGES.forEach((ex, idx) => {
    items.push({
      id: `ex-${idx}`,
      title: `学术交流：${ex.title}`,
      subtitle: `${ex.date} · ${ex.speaker} · ${ex.venue}`,
      category: '科研平台',
      path: '/research/exchange',
      keywords: `${ex.title} ${ex.speaker} ${ex.venue} ${ex.type} 报告 讲座`,
    });
  });
  COOPERATION_PARTNERS.forEach((cp, idx) => {
    items.push({
      id: `coop-${idx}`,
      title: `合作共建：${cp.name}`,
      subtitle: `${cp.highlight} · ${cp.description}`,
      category: '科研平台',
      path: '/research/cooperation',
      keywords: `${cp.name} ${cp.type} ${cp.highlight} ${cp.description} 校企合作 联合实验室`,
    });
  });

  // 6. 本科专业、硕士学位点、课程建设、实验室、学科竞赛（含睿抗/蓝桥杯/ACM等）
  UNDERGRAD_MAJORS.forEach((m) => {
    items.push({
      id: `maj-${m.code}`,
      title: `本科专业：${m.name}（${m.code}）`,
      subtitle: `${m.department} · ${m.overview}`,
      category: '专业与竞赛',
      path: '/education/undergraduate',
      keywords: `${m.name} ${m.code} ${m.department} ${m.coreCourses.join(' ')} ${m.overview} 本科 培养方案 招生`,
    });
  });
  GRADUATE_PROGRAMS.forEach((g) => {
    items.push({
      id: `grad-${g.code}`,
      title: `${g.type}：${g.name}（${g.code}）`,
      subtitle: g.directions.join(' / '),
      category: '专业与竞赛',
      path: '/education/graduate',
      keywords: `${g.name} ${g.type} ${g.code} ${g.directions.join(' ')} ${g.description} 研究生 硕士 考研 招生`,
    });
  });
  PRACTICE_AND_INNOVATION.competitions.forEach((comp, idx) => {
    items.push({
      id: `comp-${idx}`,
      title: `学科竞赛：${comp.name}`,
      subtitle: `${comp.level} · ${comp.focus}`,
      category: '专业与竞赛',
      path: '/education/innovation',
      keywords: `${comp.name} ${comp.level} ${comp.focus} 竞赛 比赛 创新创业 大创`,
    });
  });
  PRACTICE_AND_INNOVATION.labs.forEach((lab, idx) => {
    items.push({
      id: `lab-${idx}`,
      title: `实验教学室：${lab.name}`,
      subtitle: `${lab.capacity} · ${lab.usage}`,
      category: '专业与竞赛',
      path: '/education/practice',
      keywords: `${lab.name} ${lab.capacity} ${lab.usage} 实验室 实验中心 实践教学`,
    });
  });
  TEACHING_CONSTRUCTION.courses.forEach((c, idx) => {
    items.push({
      id: `course-${idx}`,
      title: `一流课程：${c.name}`,
      subtitle: `${c.level} · ${c.highlight}`,
      category: '专业与竞赛',
      path: '/education/teaching',
      keywords: `${c.name} ${c.level} ${c.category} ${c.highlight} 课程 教学建设`,
    });
  });

  // 7. 党建与学生工作（含王复员校友奖学金、校招岗位、学工动态）
  items.push({
    id: 'alumni-wangfuyuan',
    title: `校友捐赠鸣谢：${STUDENT_DATA.alumni.scholarship.name}`,
    subtitle: STUDENT_DATA.alumni.scholarship.description,
    category: '新闻与通知',
    path: '/student/alumni',
    keywords: '王复员 校友 奖学金 捐赠 鸣谢 校友风采',
  });
  STUDENT_DATA.dynamics.forEach((d, idx) => {
    items.push({
      id: `stu-dyn-${idx}`,
      title: d.title,
      subtitle: `${d.date} · 学工动态`,
      category: '新闻与通知',
      path: '/student/dynamics',
      keywords: `${d.title} ${d.tag} 学工 学生工作 评奖 资助 心理`,
    });
  });
  STUDENT_DATA.career.jobs.forEach((job, idx) => {
    items.push({
      id: `job-${idx}`,
      title: `校园招聘：${job.company}`,
      subtitle: `岗位：${job.position} · ${job.location}（截止 ${job.deadline}）`,
      category: '办事与下载',
      path: '/student/career',
      keywords: `${job.company} ${job.position} ${job.location} ${job.type} 就业 招聘 校招`,
    });
  });
  PARTY_DATA.activities.forEach((act, idx) => {
    items.push({
      id: `party-act-${idx}`,
      title: act.title,
      subtitle: `${act.date} · ${act.summary}`,
      category: '新闻与通知',
      path: '/party/activities',
      keywords: `${act.title} ${act.tag} ${act.summary} 党建 党日 支部`,
    });
  });

  // 8. 办事指南、规章制度、年度报告、下载中心
  SERVICE_GUIDES.forEach((g) => {
    items.push({
      id: `guide-${g.id}`,
      title: `办事指南：${g.title}`,
      subtitle: `面向${g.audience} · ${g.office} · ${g.timeEstimate}`,
      category: '办事与下载',
      path: '/disclosure/guides',
      keywords: `${g.title} ${g.audience} ${g.office} ${g.steps.join(' ')} 流程 办事 用印 报销 调停课`,
    });
  });
  REGULATIONS_LIST.forEach((r) => {
    items.push({
      id: `reg-${r.id}`,
      title: r.title,
      subtitle: `${r.code} · 修订日期 ${r.updatedAt}`,
      category: '办事与下载',
      path: '/disclosure/regulations',
      keywords: `${r.title} ${r.code} ${r.category} 规章制度 管理办法`,
    });
  });
  ANNUAL_REPORTS.forEach((rep, idx) => {
    items.push({
      id: `rep-${idx}`,
      title: rep.title,
      subtitle: `${rep.year} · ${rep.summary}`,
      category: '办事与下载',
      path: '/disclosure/reports',
      keywords: `${rep.title} ${rep.year} ${rep.summary} 年度报告 质量报告`,
    });
  });
  downloads.forEach((d) => {
    items.push({
      id: `dl-${d.id}`,
      title: `下载：${d.title}`,
      subtitle: `${d.category} · ${d.format} (${d.size}) · ${d.description}`,
      category: '办事与下载',
      path: '/disclosure/downloads',
      keywords: `${d.title} ${d.category} ${d.format} ${d.description} 表格 模板 下载 培养方案`,
    });
  });

  // 9. 8 大一级栏目、36 个二级栏目与五系一中心机构
  MAIN_NAVIGATION.forEach((nav) => {
    nav.children.forEach((sub) => {
      items.push({
        id: `nav-${nav.id}-${sub.id}`,
        title: `${nav.label} · ${sub.label}`,
        subtitle: sub.description,
        category: '栏目直达',
        path: sub.path,
        keywords: `${nav.label} ${nav.enLabel} ${sub.label} ${sub.description}`,
      });
    });
  });
  DEPARTMENTS.forEach((d) => {
    items.push({
      id: `dept-${d.id}`,
      title: `机构设置：${d.name}`,
      subtitle: d.summary,
      category: '栏目直达',
      path: '/overview/departments',
      keywords: `${d.name} ${d.enName} ${d.summary} 五系一中心 机构设置`,
    });
  });
  items.push(
    {
      id: 'nav-mailbox',
      title: '院长、书记信箱',
      subtitle: '在线实名建言、意见反馈与回执码查询',
      category: '栏目直达',
      path: '/mailbox',
      keywords: '院长信箱 书记信箱 留言 反馈 建议',
    },
    {
      id: 'nav-sitemap',
      title: '全站网站地图',
      subtitle: '8大一级栏目、36个二级栏目与校内重点链接索引',
      category: '栏目直达',
      path: '/sitemap',
      keywords: '网站地图 索引 全部栏目',
    },
    {
      id: 'nav-admin',
      title: '内容管理后台',
      subtitle: '在线发布通知、维护领导与照片、回复信箱与导出实时更新包',
      category: '栏目直达',
      path: '/admin',
      keywords: '后台 管理 CMS 发布 运维 更新',
    }
  );

  return items;
}

/**
 * 支持空格多关键词、并按相关度排序（标题精确命中 > 摘要命中 > 正文关键词命中）
 */
export function searchIndexItems(
  items: SearchResultItem[],
  rawQuery: string,
  activeCategory: string = '全部'
): SearchResultItem[] {
  const q = rawQuery.trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];

  const matched: { item: SearchResultItem; score: number }[] = [];

  for (const item of items) {
    if (activeCategory !== '全部' && item.category !== activeCategory) continue;
    if (terms.length === 0) {
      matched.push({ item, score: 0 });
      continue;
    }
    const titleLow = item.title.toLowerCase();
    const subLow = item.subtitle.toLowerCase();
    const keyLow = item.keywords.toLowerCase();
    const haystack = `${titleLow} ${subLow} ${keyLow}`;

    if (!terms.every((t) => haystack.includes(t))) continue;

    let score = 0;
    for (const t of terms) {
      if (titleLow.includes(t)) score += 10;
      else if (subLow.includes(t)) score += 5;
      else score += 2;
    }
    // Slightly prefer content results over generic section directory links when searching a specific keyword
    if (item.category !== '栏目直达') score += 2;
    matched.push({ item, score });
  }

  if (terms.length > 0) {
    matched.sort((a, b) => b.score - a.score);
  }
  return matched.map((m) => m.item);
}
