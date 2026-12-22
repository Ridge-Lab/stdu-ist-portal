import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  CollegeLeader,
  DownloadResource,
  MailboxMessage,
  NoticeItem,
  SsoUser,
} from '../types';
import { COLLEGE_LEADERS } from '../data/collegeData';
import {
  INITIAL_DOWNLOADS,
  INITIAL_MAILBOX_MESSAGES,
  INITIAL_NOTICES,
} from '../data/noticesAndDisclosureData';

export const SSO_DEMO_ACCOUNTS: Record<'student' | 'faculty' | 'admin', Omit<SsoUser, 'token' | 'loginTime'> & { password: string }> = {
  student: {
    id: 'u-stu-01',
    account: '2024120201',
    password: 'stdu2026',
    name: '陈思远',
    role: 'student',
    roleLabel: '在校本科生',
    department: '计算机科学与技术系 · 计2402班',
    email: '2024120201@stdu.edu.cn',
  },
  faculty: {
    id: 'u-fac-01',
    account: 'T1986042',
    password: 'stdu2026',
    name: '李明远 教授',
    role: 'faculty',
    roleLabel: '学院教职工',
    department: '人工智能与数据科学教研室',
    email: 'limy@stdu.edu.cn',
  },
  admin: {
    id: 'u-adm-01',
    account: 'admin',
    password: 'admin2026',
    name: '学院网站管理员',
    role: 'admin',
    roleLabel: 'CMS 运维管理员',
    department: '信息科学与技术学院综合办',
    email: 'ist-web@stdu.edu.cn',
  },
};

type FontScale = 'normal' | 'large' | 'xlarge';

interface ToastItem {
  id: number;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  lang: 'zh' | 'en';
  toggleLang: () => void;
  fontScale: FontScale;
  cycleFontScale: () => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  openSearchWithQuery: (q: string) => void;
  isSsoModalOpen: boolean;
  setIsSsoModalOpen: (open: boolean) => void;
  user: SsoUser | null;
  loginWithPreset: (role: 'student' | 'faculty' | 'admin') => void;
  loginWithCredentials: (account: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  notices: NoticeItem[];
  addNotice: (notice: Omit<NoticeItem, 'id' | 'views'>) => void;
  deleteNotice: (id: string) => void;
  mailboxMessages: MailboxMessage[];
  submitMailboxMessage: (
    msg: Omit<MailboxMessage, 'id' | 'ticketCode' | 'createdAt' | 'status'>
  ) => MailboxMessage;
  replyMailboxMessage: (id: string, reply: string, repliedBy: string) => void;
  downloads: DownloadResource[];
  triggerDownload: (item: DownloadResource) => boolean;
  addDownloadResource: (item: Omit<DownloadResource, 'id' | 'downloads'>) => void;
  leaders: CollegeLeader[];
  updateLeader: (id: string, patch: Partial<CollegeLeader>) => void;
  addLeader: (leader: Omit<CollegeLeader, 'id'>) => void;
  deleteLeader: (id: string) => void;
  importSiteDataJson: (rawJson: string) => { ok: boolean; error?: string };
  resetDemoData: () => void;
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  theme: 'stdu_ist_theme',
  lang: 'stdu_ist_lang',
  fontScale: 'stdu_ist_font_scale',
  ssoUser: 'stdu_ist_sso_user',
  notices: 'stdu_ist_notices_v3',
  mailbox: 'stdu_ist_mailbox_v1',
  downloads: 'stdu_ist_downloads_v1',
  leaders: 'stdu_ist_leaders_v3',
  hasLocalEdits: 'stdu_ist_has_local_edits_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [lang, setLang] = useState<'zh' | 'en'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'en' ? 'en' : 'zh';
  });

  const [fontScale, setFontScale] = useState<FontScale>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.fontScale);
    if (saved === 'large' || saved === 'xlarge') return saved;
    return 'normal';
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSsoModalOpen, setIsSsoModalOpen] = useState(false);
  const [user, setUser] = useState<SsoUser | null>(() => readStorage<SsoUser | null>(STORAGE_KEYS.ssoUser, null));
  const [notices, setNotices] = useState<NoticeItem[]>(() => readStorage<NoticeItem[]>(STORAGE_KEYS.notices, INITIAL_NOTICES));
  const [mailboxMessages, setMailboxMessages] = useState<MailboxMessage[]>(() =>
    readStorage<MailboxMessage[]>(STORAGE_KEYS.mailbox, INITIAL_MAILBOX_MESSAGES)
  );
  const [downloads, setDownloads] = useState<DownloadResource[]>(() =>
    readStorage<DownloadResource[]>(STORAGE_KEYS.downloads, INITIAL_DOWNLOADS)
  );
  const [leaders, setLeaders] = useState<CollegeLeader[]>(() =>
    readStorage<CollegeLeader[]>(STORAGE_KEYS.leaders, COLLEGE_LEADERS)
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
    localStorage.setItem(STORAGE_KEYS.fontScale, fontScale);
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notices, JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.mailbox, JSON.stringify(mailboxMessages));
  }, [mailboxMessages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.downloads, JSON.stringify(downloads));
  }, [downloads]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.leaders, JSON.stringify(leaders));
  }, [leaders]);

  // Real-time static hot-reload: when deployed on a server, replacing public/data/site-data.json
  // immediately syncs new notices, leaders & downloads to all visitors without rebuilding frontend code.
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEYS.hasLocalEdits) === '1') return;
    fetch(`./data/site-data.json?t=${Date.now()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data !== 'object') return;
        if (Array.isArray(data.notices) && data.notices.length > 0) setNotices(data.notices);
        if (Array.isArray(data.leaders) && data.leaders.length > 0) setLeaders(data.leaders);
        if (Array.isArray(data.downloads) && data.downloads.length > 0) setDownloads(data.downloads);
        if (Array.isArray(data.mailboxMessages) && data.mailboxMessages.length > 0) {
          setMailboxMessages(data.mailboxMessages);
        }
      })
      .catch(() => {
        // Offline file:// or missing JSON falls back cleanly to bundled defaults
      });
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for instant full-site search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openSearchWithQuery = useCallback((q: string) => {
    setSearchQuery(q);
    setIsSearchOpen(true);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    showToast(next === 'dark' ? '已切换至深色浏览模式' : '已切换至浅色学术模式', 'info');
  }, [theme, showToast]);

  const toggleLang = useCallback(() => {
    const next = lang === 'zh' ? 'en' : 'zh';
    setLang(next);
    localStorage.setItem(STORAGE_KEYS.lang, next);
    document.documentElement.lang = next === 'en' ? 'en' : 'zh-CN';
    showToast(next === 'en' ? 'Switched to English Interface (EN)' : '已切换至中文界面（简体中文）', 'info');
  }, [lang, showToast]);

  const cycleFontScale = useCallback(() => {
    const next: FontScale = fontScale === 'normal' ? 'large' : fontScale === 'large' ? 'xlarge' : 'normal';
    setFontScale(next);
    const label = next === 'normal' ? '标准字号 (100%)' : next === 'large' ? '大字适老模式 (112%)' : '特大关怀模式 (125%)';
    showToast(`无障碍阅读：${label}`, 'info');
  }, [fontScale, showToast]);

  const createSession = (preset: Omit<SsoUser, 'token' | 'loginTime'>): SsoUser => ({
    ...preset,
    token: `STDU-SSO-${Math.random().toString(36).slice(2, 10).toUpperCase()}-${Date.now().toString().slice(-4)}`,
    loginTime: new Date().toLocaleString('zh-CN', { hour12: false }),
  });

  const loginWithPreset = useCallback(
    (role: 'student' | 'faculty' | 'admin') => {
      const { password: _pwd, ...profile } = SSO_DEMO_ACCOUNTS[role];
      const session = createSession(profile);
      setUser(session);
      localStorage.setItem(STORAGE_KEYS.ssoUser, JSON.stringify(session));
      setIsSsoModalOpen(false);
      showToast(`统一身份认证成功！欢迎您，${session.name}（全站各子系统已免重登）`, 'success');
    },
    [showToast]
  );

  const loginWithCredentials = useCallback(
    (account: string, password: string) => {
      const trimmed = account.trim();
      const matched = Object.values(SSO_DEMO_ACCOUNTS).find(
        (acc) => acc.account.toLowerCase() === trimmed.toLowerCase() && acc.password === password
      );
      if (!matched) {
        return { ok: false, error: '学号/工号或密码不正确，可使用下方一键体验测试账号登录。' };
      }
      const { password: _pwd, ...profile } = matched;
      const session = createSession(profile);
      setUser(session);
      localStorage.setItem(STORAGE_KEYS.ssoUser, JSON.stringify(session));
      setIsSsoModalOpen(false);
      showToast(`统一身份认证成功！欢迎您，${session.name}（SSO单点令牌已生效）`, 'success');
      return { ok: true };
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.ssoUser);
    showToast('已安全退出石家庄铁道大学统一身份认证会话', 'info');
  }, [showToast]);

  const addNotice = useCallback(
    (notice: Omit<NoticeItem, 'id' | 'views'>) => {
      const created: NoticeItem = {
        ...notice,
        id: `notice-${Date.now()}`,
        views: 1,
      };
      localStorage.setItem(STORAGE_KEYS.hasLocalEdits, '1');
      setNotices((prev) => [created, ...prev]);
      showToast(`新通知《${created.title}》已同步发布至官网前台！`, 'success');
    },
    [showToast]
  );

  const deleteNotice = useCallback(
    (id: string) => {
      localStorage.setItem(STORAGE_KEYS.hasLocalEdits, '1');
      setNotices((prev) => prev.filter((n) => n.id !== id));
      showToast('已从官网栏目移除该条通知公告', 'info');
    },
    [showToast]
  );

  const submitMailboxMessage = useCallback(
    (msg: Omit<MailboxMessage, 'id' | 'ticketCode' | 'createdAt' | 'status'>) => {
      const now = new Date();
      const created: MailboxMessage = {
        ...msg,
        id: `mb-${Date.now()}`,
        ticketCode: `IST-2026-${Math.floor(1100 + Math.random() * 8800)}`,
        createdAt: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
        status: '待受理',
      };
      setMailboxMessages((prev) => [created, ...prev]);
      showToast(`留言提交成功！查询回执码：${created.ticketCode}`, 'success');
      return created;
    },
    [showToast]
  );

  const replyMailboxMessage = useCallback(
    (id: string, reply: string, repliedBy: string) => {
      const now = new Date();
      const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      setMailboxMessages((prev) =>
        prev.map((m) =>
          m.id === id ? { ...m, status: '已办结', reply, repliedBy, repliedAt: timeStr } : m
        )
      );
      showToast('信箱回复已保存并同步至前台回执查询系统！', 'success');
    },
    [showToast]
  );

  const triggerDownload = useCallback(
    (item: DownloadResource) => {
      if (item.requiresSso && !user) {
        showToast('该校内专用表格需先完成统一身份认证（一次登录后全站免重登）', 'warning');
        setIsSsoModalOpen(true);
        return false;
      }
      const content = [
        '==============================================================',
        '石家庄铁道大学信息科学与技术学院 · 官方网站下载中心文件',
        '==============================================================',
        `文件名称：${item.title}`,
        `所属分类：${item.category} | 原文件格式：${item.format} | 更新日期：${item.updatedAt}`,
        `鉴权状态：${item.requiresSso && user ? `SSO统一身份已验证 (${user.name} / ${user.account})` : '公开资料直接下载'}`,
        '--------------------------------------------------------------',
        item.previewContent,
        '--------------------------------------------------------------',
        '说明：本文件由学院新版官网静态演示系统实时生成，正式上线接入校内OSS存储后将直接下发原格式附件。',
      ].join('\n');

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${item.title}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloads((prev) =>
        prev.map((d) => (d.id === item.id ? { ...d, downloads: d.downloads + 1 } : d))
      );
      showToast(`已开始下载：《${item.title}》`, 'success');
      return true;
    },
    [user, showToast]
  );

  const addDownloadResource = useCallback(
    (item: Omit<DownloadResource, 'id' | 'downloads'>) => {
      const created: DownloadResource = {
        ...item,
        id: `dl-${Date.now()}`,
        downloads: 0,
      };
      localStorage.setItem(STORAGE_KEYS.hasLocalEdits, '1');
      setDownloads((prev) => [created, ...prev]);
      showToast(`已上架下载资源：《${created.title}》`, 'success');
    },
    [showToast]
  );

  const updateLeader = useCallback(
    (id: string, patch: Partial<CollegeLeader>) => {
      localStorage.setItem(STORAGE_KEYS.hasLocalEdits, '1');
      setLeaders((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
      showToast('现任领导信息与照片已实时同步至“学院概况-现任领导”页面', 'success');
    },
    [showToast]
  );

  const addLeader = useCallback(
    (leader: Omit<CollegeLeader, 'id'>) => {
      const created: CollegeLeader = {
        ...leader,
        id: `leader-${Date.now()}`,
        verified: true,
      };
      localStorage.setItem(STORAGE_KEYS.hasLocalEdits, '1');
      setLeaders((prev) => [...prev, created]);
      showToast(`已新增现任领导：${created.name}（${created.role}）`, 'success');
    },
    [showToast]
  );

  const deleteLeader = useCallback(
    (id: string) => {
      localStorage.setItem(STORAGE_KEYS.hasLocalEdits, '1');
      setLeaders((prev) => prev.filter((l) => l.id !== id));
      showToast('已移除该条领导信息', 'info');
    },
    [showToast]
  );

  const importSiteDataJson = useCallback(
    (rawJson: string) => {
      try {
        const parsed = JSON.parse(rawJson);
        if (!parsed || typeof parsed !== 'object') {
          return { ok: false, error: 'JSON 格式不正确' };
        }
        if (Array.isArray(parsed.notices)) setNotices(parsed.notices);
        if (Array.isArray(parsed.leaders)) setLeaders(parsed.leaders);
        if (Array.isArray(parsed.downloads)) setDownloads(parsed.downloads);
        if (Array.isArray(parsed.mailboxMessages)) setMailboxMessages(parsed.mailboxMessages);
        localStorage.setItem(STORAGE_KEYS.hasLocalEdits, '1');
        showToast('已成功导入 site-data.json 并即时更新全站内容！', 'success');
        return { ok: true };
      } catch {
        return { ok: false, error: '无法解析 JSON 文件，请确认选择的是有效的 site-data.json 数据包。' };
      }
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setNotices(INITIAL_NOTICES);
    setMailboxMessages(INITIAL_MAILBOX_MESSAGES);
    setDownloads(INITIAL_DOWNLOADS);
    setLeaders(COLLEGE_LEADERS);
    localStorage.removeItem(STORAGE_KEYS.notices);
    localStorage.removeItem(STORAGE_KEYS.mailbox);
    localStorage.removeItem(STORAGE_KEYS.downloads);
    localStorage.removeItem(STORAGE_KEYS.leaders);
    localStorage.removeItem(STORAGE_KEYS.hasLocalEdits);
    showToast('已恢复初始官方数据并重新启用线上 JSON 同步', 'info');
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        toggleLang,
        fontScale,
        cycleFontScale,
        isSearchOpen,
        setIsSearchOpen,
        searchQuery,
        setSearchQuery,
        openSearchWithQuery,
        isSsoModalOpen,
        setIsSsoModalOpen,
        user,
        loginWithPreset,
        loginWithCredentials,
        logout,
        notices,
        addNotice,
        deleteNotice,
        mailboxMessages,
        submitMailboxMessage,
        replyMailboxMessage,
        downloads,
        triggerDownload,
        addDownloadResource,
        leaders,
        updateLeader,
        addLeader,
        deleteLeader,
        importSiteDataJson,
        resetDemoData,
        showToast,
      }}
    >
      {children}
      {/* Global Toast Container */}
      <div
        aria-live="polite"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] flex flex-col gap-2 pointer-events-none w-[min(92vw,440px)]"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-xl px-4 py-3 text-sm font-medium shadow-xl border flex items-center gap-2.5 animate-fade-up ${
              toast.type === 'success'
                ? 'bg-slate-900/95 text-white border-emerald-500/40 dark:bg-emerald-950/95'
                : toast.type === 'warning'
                ? 'bg-amber-950/95 text-amber-50 border-amber-400/40'
                : 'bg-slate-900/95 text-sky-50 border-sky-400/40'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                toast.type === 'success'
                  ? 'bg-emerald-400'
                  : toast.type === 'warning'
                  ? 'bg-amber-400'
                  : 'bg-sky-400'
              }`}
            />
            <span className="leading-snug">{toast.message}</span>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
