import { KeyExternalLink, MainNavItem } from '../types';

/**
 * 严格遵循《石家庄铁道大学信息科学与技术学院网站栏目规划方案（精简版）》
 * 一级栏目 8 个，二级栏目 36 个
 */
export const MAIN_NAVIGATION: MainNavItem[] = [
  {
    id: 'overview',
    label: '学院概况',
    enLabel: 'Overview',
    path: '/overview/intro',
    description: '溯源1986，传承铁道兵精神与信息学科底蕴，了解学院发展脉络与五系一中心架构。',
    children: [
      { id: 'intro', label: '学院简介', path: '/overview/intro', description: '发展脉络时间轴、学科定位、办学特色与院训院徽释义' },
      { id: 'leaders', label: '现任领导', path: '/overview/leaders', description: '党委书记、院长、副书记、副院长职责分工与联系方式' },
      { id: 'departments', label: '机构设置', path: '/overview/departments', description: '五系一中心组织架构与各教学科研基层单位简介' },
      { id: 'contact', label: '联系我们', path: '/overview/contact', description: '学院地址、联系电话、电子邮箱及办公楼宇分布' },
    ],
    featuredLink: {
      title: '1986 — 2026 学院发展时间轴',
      subtitle: '建系40周年办学脉络全景浏览',
      path: '/overview/intro',
    },
  },
  {
    id: 'faculty',
    label: '师资队伍',
    enLabel: 'Faculty',
    path: '/faculty/stats',
    description: '汇聚高层次人才与行业骨干，支持按系部、职称、学位点及荣誉标签精准检索。',
    children: [
      { id: 'stats', label: '师资概况', path: '/faculty/stats', description: '教职工规模、职称结构、学历结构与导师队伍数据概览' },
      { id: 'directory', label: '教师名录', path: '/faculty/directory', description: '按系部/职称/人才标签多维度实时检索学院教师' },
      { id: 'supervisors', label: '研究生导师', path: '/faculty/supervisors', description: '按计算机科学与技术、网络空间安全、电子信息学位点查询' },
      { id: 'recruitment', label: '人才招聘', path: '/faculty/recruitment', description: '年度高层次人才及青年博士招聘计划与应聘通道' },
    ],
    featuredLink: {
      title: '2026 年度高层次人才引进计划',
      subtitle: '诚邀人工智能、网安与轨道信息化英才加盟',
      path: '/faculty/recruitment',
    },
  },
  {
    id: 'education',
    label: '人才培养',
    enLabel: 'Education',
    path: '/education/undergraduate',
    description: '构建本硕贯通的新工科培养体系，强化一流课程、实践教学与学科创新竞赛育人。',
    children: [
      { id: 'undergraduate', label: '本科专业', path: '/education/undergraduate', description: '计算机、电子信息、软工、网工、数媒五大本科专业详解' },
      { id: 'graduate', label: '研究生教育', path: '/education/graduate', description: '学术硕士（计科、网安）与专业硕士（电子信息）培养体系' },
      { id: 'teaching', label: '教学建设', path: '/education/teaching', description: '一流课程、课程思政示范课、教学成果奖与教改项目' },
      { id: 'practice', label: '实践教学', path: '/education/practice', description: '信息科学与技术实验中心、专业实验室与校外实习基地' },
      { id: 'innovation', label: '竞赛与创新', path: '/education/innovation', description: '蓝桥杯、ACM、互联网+、大创项目与创新创业课程' },
      { id: 'admission', label: '招生信息', path: '/education/admission', description: '本研招生简章入口、历年选考科目及报考咨询指南' },
    ],
    featuredLink: {
      title: '学校教务管理系统',
      subtitle: '直达选课、成绩与教务综合服务',
      path: 'https://jwc.stdu.edu.cn',
      external: true,
    },
  },
  {
    id: 'research',
    label: '科学研究',
    enLabel: 'Research',
    path: '/research/platforms',
    description: '依托五大省部级科研教学平台，近五年科研经费超8000万元，深度赋能铁路与数字经济。',
    children: [
      { id: 'platforms', label: '科研平台', path: '/research/platforms', description: '五大省部级重点实验室、示范基地与创新中心独立详情页' },
      { id: 'teams', label: '科研团队', path: '/research/teams', description: '人工智能、轨道信息、网络安全与电磁信息处理科研团队' },
      { id: 'achievements', label: '项目与成果', path: '/research/achievements', description: '国家级/省部级/铁路行业课题、论文专利软著与科研奖励' },
      { id: 'exchange', label: '学术交流', path: '/research/exchange', description: '前沿学术报告预告回顾、国内外访学与高水平学术会议' },
      { id: 'cooperation', label: '合作共建', path: '/research/cooperation', description: '通号院、达梦数据库、北京交通大学等校企校际协同共建' },
    ],
    featuredLink: {
      title: '河北省电磁环境效应与信息处理重点实验室',
      subtitle: '进入省级重点科研平台独立专题页',
      path: '/research/platforms/electromagnetic-lab',
    },
  },
  {
    id: 'party',
    label: '党建工作',
    enLabel: 'Party Building',
    path: '/party/committee',
    description: '以高质量党建引领学院高质量发展，推动党建与立德树人、科研攻关深度融合。',
    accent: 'red',
    children: [
      { id: 'committee', label: '党委概况', path: '/party/committee', description: '学院党委简介、政治职责定位及党委委员职责分工' },
      { id: 'branches', label: '支部设置', path: '/party/branches', description: '教工党支部与学生党支部组织架构及样板支部建设' },
      { id: 'study', label: '理论学习', path: '/party/study', description: '重要政治理论学习文件、中心组学习资料与学习安排' },
      { id: 'activities', label: '党建活动', path: '/party/activities', description: '主题党日、红色研学、支部共建与“党建+科研育人”实践' },
      { id: 'development', label: '党员发展', path: '/party/development', description: '党员发展标准流程、各阶段公示信息与材料规范下载' },
    ],
    featuredLink: {
      title: '党员发展全流程可视化指南',
      subtitle: '入党申请 → 积极分子 → 发展对象 → 预备 → 转正',
      path: '/party/development',
    },
  },
  {
    id: 'student',
    label: '学生工作',
    enLabel: 'Student Affairs',
    path: '/student/dynamics',
    description: '服务信息学子成长成才，涵盖学工管理、精准就业、团学社团、榜样引领与校友联结。',
    children: [
      { id: 'dynamics', label: '学工动态', path: '/student/dynamics', description: '日常管理通知、评奖评优、心理健康教育与精准资助工作' },
      { id: 'career', label: '就业服务', path: '/student/career', description: '名企招聘、专场宣讲、访企拓岗、就业质量与求职指导' },
      { id: 'organizations', label: '团学组织', path: '/student/organizations', description: '学院团委、学生会、研究生会及科技类专业社团风采' },
      { id: 'scholars', label: '优秀学子', path: '/student/scholars', description: '国家奖学金获得者、学科竞赛标兵、考研与高质量就业典型' },
      { id: 'alumni', label: '校友风采', path: '/student/alumni', description: '科研创业铁路行业杰出校友及“王复员校友奖学金”捐赠鸣谢' },
    ],
    featuredLink: {
      title: '“王复员校友奖学金”捐赠鸣谢专题',
      subtitle: '饮水思源，凝聚校友力量助力信息学子成才',
      path: '/student/alumni',
    },
  },
  {
    id: 'notices',
    label: '通知公告',
    enLabel: 'Notices',
    path: '/notices/college',
    description: '第一时间发布学院行政、教学、科研、学工动态、重要公示及学术会议预告。',
    children: [
      { id: 'college', label: '学院通知', path: '/notices/college', description: '按时间倒序排列，支持行政、教学、科研、学工标签精准筛选' },
      { id: 'publicity', label: '公示专区', path: '/notices/publicity', description: '评奖评优、职称评审、研究生复试录取等规范化公示' },
      { id: 'events', label: '会议与活动预告', path: '/notices/events', description: '院务会、教学例会、学术前沿报告与学科竞赛日程' },
    ],
    featuredLink: {
      title: '“智构新页 数启风华”网页设计大赛专题',
      subtitle: '查看现场答辩日程与评审通知',
      path: '/notices/events',
    },
  },
  {
    id: 'disclosure',
    label: '信息公开',
    enLabel: 'Disclosure',
    path: '/disclosure/regulations',
    description: '推进院务公开透明与数字化服务，提供制度汇编、年度报告、高频办事流程与表格下载。',
    children: [
      { id: 'regulations', label: '规章制度', path: '/disclosure/regulations', description: '学院行政管理、本科教学与科研经费管理办法汇编' },
      { id: 'reports', label: '年度报告', path: '/disclosure/reports', description: '学院本科教学质量年度报告与毕业生就业质量报告' },
      { id: 'guides', label: '办事指南', path: '/disclosure/guides', description: '用印审批、财务报销、调停课、学籍证明等一站式流程指引' },
      { id: 'downloads', label: '下载中心', path: '/disclosure/downloads', description: '常用申请表格、论文模板、培养方案与规范文档集中下载' },
    ],
    featuredLink: {
      title: '高频办事指南可视化流程图',
      subtitle: '用印 · 报销 · 调停课 · 学籍证明一图办结',
      path: '/disclosure/guides',
    },
  },
];

/**
 * 规划方案表 12：首页五大高频功能入口（精简整合，杜绝冗余）
 */
export const HOME_QUICK_ENTRANCES = [
  {
    id: 'admission',
    title: '招生咨询',
    subtitle: '本科专业、选考科目与招办直达',
    path: '/education/admission',
    externalUrl: 'https://www.stdu.edu.cn',
    externalLabel: '学校招办',
    icon: 'GraduationCap',
  },
  {
    id: 'career',
    title: '就业服务',
    subtitle: '名企招聘、专场宣讲与访企拓岗',
    path: '/student/career',
    externalUrl: 'https://stdu.zhihui.jiuyeqiao.cn',
    externalLabel: '就业信息网',
    icon: 'Briefcase',
  },
  {
    id: 'graduate',
    title: '研究生招生',
    subtitle: '计科/网安学硕、电子信息专硕',
    path: '/education/graduate',
    externalUrl: 'https://yjs.stdu.edu.cn',
    externalLabel: '研究生学院',
    icon: 'BookOpen',
  },
  {
    id: 'mailbox',
    title: '院长、书记信箱',
    subtitle: '在线实名建言与回执进度追踪',
    path: '/mailbox',
    icon: 'Mail',
  },
  {
    id: 'sitemap',
    title: '网站地图',
    subtitle: '全站 8 大栏目 36 项服务索引',
    path: '/sitemap',
    icon: 'Map',
  },
] as const;

/**
 * 规划方案表 13：重点链接配置表（8 项，按建议位置精准部署）
 */
export const KEY_EXTERNAL_LINKS: KeyExternalLink[] = [
  {
    id: 'stdu-home',
    name: '石家庄铁道大学主页',
    url: 'https://www.stdu.edu.cn',
    category: 'campus',
    placement: '页眉 / 页脚',
    description: '返回石家庄铁道大学官方总门户网站',
  },
  {
    id: 'stdu-zsb',
    name: '学校招生办公室',
    url: 'https://www.stdu.edu.cn',
    category: 'campus',
    placement: '招生信息 / 首页入口',
    description: '本科招生章程、历年分数线与计划查询',
  },
  {
    id: 'stdu-yjs',
    name: '学校研究生学院',
    url: 'https://yjs.stdu.edu.cn',
    category: 'campus',
    placement: '研究生教育 / 首页入口',
    description: '硕博招生目录、复试政策与培养管理',
  },
  {
    id: 'stdu-career',
    name: '学校就业指导中心',
    url: 'https://stdu.zhihui.jiuyeqiao.cn',
    category: 'campus',
    placement: '就业服务',
    description: '校园招聘会、网签派遣与职业生涯规划',
  },
  {
    id: 'stdu-jwc',
    name: '学校教务管理系统',
    url: 'https://jwc.stdu.edu.cn',
    category: 'campus',
    placement: '人才培养',
    description: '本科选课、课表查询、成绩单与教务公告',
  },
  {
    id: 'stdu-portal',
    name: '学校信息门户',
    url: 'https://my.stdu.edu.cn',
    category: 'campus',
    placement: '页脚 / 统一身份工作台',
    description: '数字校园统一身份认证（SSO）与综合办事大厅',
  },
  {
    id: 'lab-em',
    name: '河北省电磁环境效应与信息处理重点实验室',
    url: '#/research/platforms/electromagnetic-lab',
    category: 'platform',
    placement: '科研平台',
    description: '依托学院建设的省级重点科研平台独立专题页',
  },
  {
    id: 'lab-ai',
    name: '石家庄市人工智能重点实验室',
    url: '#/research/platforms/ai-lab',
    category: 'platform',
    placement: '科研平台',
    description: '聚焦人工智能、多模态感知与智能交通的市级重点实验室',
  },
];
