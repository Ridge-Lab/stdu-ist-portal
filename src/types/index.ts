export interface SubNavItem {
  id: string;
  label: string;
  path: string;
  description: string;
}

export interface MainNavItem {
  id: string;
  label: string;
  enLabel: string;
  path: string;
  description: string;
  accent?: 'blue' | 'red';
  children: SubNavItem[];
  featuredLink?: {
    title: string;
    subtitle: string;
    path: string;
    external?: boolean;
  };
}

export interface KeyExternalLink {
  id: string;
  name: string;
  url: string;
  category: 'campus' | 'platform' | 'industry';
  placement: string;
  description: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  category: '行政' | '教学' | '科研' | '学工' | '公示' | '会议与活动';
  section: 'college' | 'publicity' | 'events';
  date: string;
  department: string;
  pinned?: boolean;
  summary: string;
  content: string[];
  location?: string;
  eventTime?: string;
  attachmentName?: string;
  image?: string;
  imageCaption?: string;
  views: number;
}

export interface CollegeLeader {
  id: string;
  role: string;
  name: string;
  title: string;
  photo?: string;
  verified?: boolean;
  responsibilities: string;
  research: string;
  office: string;
  contact: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  enName?: string;
  photo?: string;
  position?: string;
  title: '教授' | '副教授' | '讲师/青年教师' | '实验与教辅' | '行政与学工' | '高级实验师';
  department:
    | '计算机科学与技术系'
    | '电子信息工程系'
    | '软件工程系'
    | '网络工程与技术系'
    | '数字媒体技术系'
    | '电磁环境效应研究中心'
    | '信息科学与技术实验中心'
    | '学院办公室'
    | '学生工作办公室、团委';
  degree: '博士' | '硕士';
  supervisorType?: ('学术硕导' | '专业硕导' | '博导')[];
  degreePrograms?: ('计算机科学与技术' | '网络空间安全' | '电子信息')[];
  honors: string[];
  researchAreas: string[];
  bio: string;
  education?: string[];
  courses?: string[];
  projects?: string[];
  publications?: string[];
  socialRoles?: string[];
  admissionNote?: string;
  homepageUrl?: string;
  office: string;
  email: string;
  verifiedPublic?: boolean;
}

export interface ResearchPlatform {
  slug: string;
  name: string;
  level: string;
  shortName: string;
  established: string;
  director: string;
  tagline: string;
  image: string;
  overview: string;
  directions: string[];
  facilities: string[];
  achievements: string[];
  externalUrl?: string;
  contactOffice: string;
}

export interface MailboxMessage {
  id: string;
  ticketCode: string;
  target: '院长信箱' | '党委书记信箱';
  category: '教学培养' | '科研平台' | '学生服务' | '网站与信息化' | '意见建议';
  senderName: string;
  senderRole: string;
  senderId?: string;
  contact: string;
  subject: string;
  content: string;
  createdAt: string;
  status: '已办结' | '办理中' | '待受理';
  isPublic: boolean;
  reply?: string;
  repliedAt?: string;
  repliedBy?: string;
}

export interface DownloadResource {
  id: string;
  title: string;
  category: '培养方案' | '教务表格' | '科研管理' | '党团与学工' | '毕业与学位';
  format: 'PDF' | 'DOCX' | 'XLSX' | 'ZIP';
  size: string;
  updatedAt: string;
  downloads: number;
  requiresSso?: boolean;
  description: string;
  previewContent: string;
}

export interface SsoUser {
  id: string;
  account: string;
  name: string;
  role: 'student' | 'faculty' | 'admin';
  roleLabel: string;
  department: string;
  email: string;
  token: string;
  loginTime: string;
}
