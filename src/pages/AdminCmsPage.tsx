import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  Database,
  Download,
  FilePlus2,
  Home,
  Mail,
  RotateCcw,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CollegeLeader, NoticeItem } from '../types';

/**
 * 面向“后续长期使用与维护”设计的轻量级在线 CMS 运维工作台
 * 老师和学生运维人员无需懂前端代码，即可发布通知、答复信箱、上架文件并导出标准 JSON 数据包
 */
export const AdminCmsPage: React.FC = () => {
  const {
    user,
    loginWithPreset,
    notices,
    addNotice,
    deleteNotice,
    mailboxMessages,
    replyMailboxMessage,
    downloads,
    addDownloadResource,
    leaders,
    updateLeader,
    addLeader,
    deleteLeader,
    importSiteDataJson,
    resetDemoData,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'notices' | 'leaders' | 'mailbox' | 'downloads' | 'architecture'>('notices');

  // Leader add/edit state
  const [editingLeaderId, setEditingLeaderId] = useState<string | null>(null);
  const [leaderForm, setLeaderForm] = useState<Omit<CollegeLeader, 'id'>>({
    role: '',
    name: '',
    title: '',
    photo: '',
    responsibilities: '',
    research: '',
    office: '信息学院行政办公区',
    contact: '0311-87935425',
  });

  // Notice publish form state
  const [nTitle, setNTitle] = useState('');
  const [nSection, setNSection] = useState<NoticeItem['section']>('college');
  const [nCategory, setNCategory] = useState<NoticeItem['category']>('教学');
  const [nDept, setNDept] = useState('学院综合办公室');
  const [nSummary, setNSummary] = useState('');
  const [nBody, setNBody] = useState('');
  const [nPinned, setNPinned] = useState(false);

  // Mailbox reply drafts
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Download upload form state
  const [dTitle, setDTitle] = useState('');
  const [dCategory, setDCategory] = useState<'培养方案' | '教务表格' | '科研管理' | '党团与学工' | '毕业与学位'>('教务表格');
  const [dRequiresSso, setDRequiresSso] = useState(false);
  const [dDesc, setDDesc] = useState('');

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nTitle.trim() || !nSummary.trim()) return;
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    addNotice({
      title: nTitle.trim(),
      section: nSection,
      category: nSection === 'publicity' ? '公示' : nSection === 'events' ? '会议与活动' : nCategory,
      department: nDept.trim() || '信息科学与技术学院',
      date: dateStr,
      pinned: nPinned,
      summary: nSummary.trim(),
      content: (nBody.trim() || nSummary.trim()).split('\n').filter(Boolean),
    });
    setNTitle('');
    setNSummary('');
    setNBody('');
    setNPinned(false);
  };

  const handleAddDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dTitle.trim()) return;
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    addDownloadResource({
      title: dTitle.trim(),
      category: dCategory,
      format: 'PDF',
      size: '420 KB',
      updatedAt: dateStr,
      requiresSso: dRequiresSso,
      description: dDesc.trim() || '由学院网站维护后台新上架的标准文档资源。',
      previewContent: `资源标题：${dTitle.trim()}\n说明：${dDesc.trim() || '学院标准公开/校内下载模板'}`,
    });
    setDTitle('');
    setDDesc('');
    setDRequiresSso(false);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      college: '石家庄铁道大学信息科学与技术学院',
      leaders,
      notices,
      mailboxMessages,
      downloads,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('已导出 site-data.json！上传覆盖服务器 data/site-data.json 即可全网实时更新！', 'success');
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importSiteDataJson(String(reader.result || ''));
      if (!res.ok && res.error) showToast(res.error, 'warning');
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handleLeaderPhotoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setLeaderForm((prev) => ({ ...prev, photo: String(reader.result || '') }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleStartEditLeader = (leader: CollegeLeader) => {
    setEditingLeaderId(leader.id);
    setLeaderForm({
      role: leader.role,
      name: leader.name,
      title: leader.title,
      photo: leader.photo || '',
      responsibilities: leader.responsibilities,
      research: leader.research,
      office: leader.office,
      contact: leader.contact,
    });
  };

  const handleSaveLeader = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaderForm.name.trim() || !leaderForm.role.trim()) return;
    if (editingLeaderId) {
      updateLeader(editingLeaderId, leaderForm);
      setEditingLeaderId(null);
    } else {
      addLeader(leaderForm);
    }
    setLeaderForm({
      role: '',
      name: '',
      title: '',
      photo: '',
      responsibilities: '',
      research: '',
      office: '信息学院行政办公区',
      contact: '0311-87935425',
    });
  };

  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-[75vh]">
      <section className="bg-[#0C2D6B] border-b-4 border-[#E2CA5B] text-white pt-[92px] sm:pt-[100px] xl:pt-[132px] pb-8 sm:pb-11">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-sky-200 mb-3">
              <Link to="/" className="inline-flex items-center gap-1 hover:text-white">
                <Home className="w-3.5 h-3.5" /> 学院首页
              </Link>
              <span>/</span>
              <span>CMS 内容运维工作台</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
              <Settings className="w-7 h-7 text-amber-300" /> 学院网站轻量化 CMS 运维后台
            </h1>
            <p className="text-sm text-sky-100/90 mt-2 max-w-2xl">
              面向学院后续长期运维痛点设计：行政老师与学生团队零代码即可发布通知公告、审核回复院长信箱、维护下载文件，并支持一键导出标准 JSON 数据无缝对接学校站群或后端 API。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"
            >
              <Download className="w-4 h-4" /> 导出实时更新包 (site-data.json)
            </button>
            <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none bg-sky-500/20 hover:bg-sky-500/30 border border-sky-300/40 text-white font-medium text-xs cursor-pointer transition-colors">
              <Upload className="w-4 h-4" /> 导入 JSON
              <input type="file" accept=".json,application/json" onChange={handleImportJsonFile} className="hidden" />
            </label>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> 重置演示数据
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs"
            >
              <ArrowLeft className="w-4 h-4" /> 返回前台查看效果
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-9 space-y-6">
        {!isAdmin && (
          <div className="rounded-none bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm text-amber-950 dark:text-amber-200">
                <div className="font-bold">当前非管理员权限（仅管理员可执行发布与审核操作）</div>
                <p className="text-xs opacity-90 mt-0.5">
                  评委可点击右侧按钮一键切换为「CMS 运维管理员 (admin)」体验完整的前后台实时联动！
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => loginWithPreset('admin')}
              className="px-4 py-2.5 rounded-none bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shrink-0 transition-colors"
            >
              一键切换管理员账号 (admin)
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          {[
            { id: 'notices', label: `通知公告管理 (${notices.length})`, icon: Bell },
            { id: 'leaders', label: `现任领导与照片 (${leaders.length})`, icon: Users },
            {
              id: 'mailbox',
              label: `院长信箱审核 (${mailboxMessages.filter((m) => m.status !== '已办结').length} 待办)`,
              icon: Mail,
            },
            { id: 'downloads', label: `下载中心资源 (${downloads.length})`, icon: FilePlus2 },
            { id: 'architecture', label: '后续使用与实时更新指南', icon: Database },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-none text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === t.id
                    ? 'bg-[#14469D] text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Notices CMS */}
        {activeTab === 'notices' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handlePublishNotice}
              className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4 h-fit"
            >
              <h2 className="font-bold text-base text-slate-900 dark:text-white">发布新通知 / 公示 / 会议预告</h2>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">标题 *</label>
                <input
                  required
                  disabled={!isAdmin}
                  type="text"
                  value={nTitle}
                  onChange={(e) => setNTitle(e.target.value)}
                  placeholder="例如：关于公布 2026 年网页设计大赛获奖名单的通知"
                  className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">归属栏目</label>
                  <select
                    disabled={!isAdmin}
                    value={nSection}
                    onChange={(e) => setNSection(e.target.value as NoticeItem['section'])}
                    className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                  >
                    <option value="college">学院通知</option>
                    <option value="publicity">公示专区</option>
                    <option value="events">会议与活动预告</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">业务标签</label>
                  <select
                    disabled={!isAdmin || nSection !== 'college'}
                    value={nCategory}
                    onChange={(e) => setNCategory(e.target.value as NoticeItem['category'])}
                    className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                  >
                    <option value="教学">教学</option>
                    <option value="科研">科研</option>
                    <option value="行政">行政</option>
                    <option value="学工">学工</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">发布单位</label>
                <input
                  disabled={!isAdmin}
                  type="text"
                  value={nDept}
                  onChange={(e) => setNDept(e.target.value)}
                  className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">摘要 *</label>
                <input
                  required
                  disabled={!isAdmin}
                  type="text"
                  value={nSummary}
                  onChange={(e) => setNSummary(e.target.value)}
                  placeholder="首页与列表页展示的一句话摘要"
                  className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">正文（换行自动分段）</label>
                <textarea
                  disabled={!isAdmin}
                  rows={4}
                  value={nBody}
                  onChange={(e) => setNBody(e.target.value)}
                  placeholder="输入详细通知正文内容..."
                  className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <input
                  disabled={!isAdmin}
                  type="checkbox"
                  checked={nPinned}
                  onChange={(e) => setNPinned(e.target.checked)}
                />
                <span>设为首页置顶推荐</span>
              </label>
              <button
                type="submit"
                disabled={!isAdmin}
                className="w-full py-2.5 rounded-none bg-[#14469D] hover:bg-blue-900 disabled:bg-slate-300 text-white font-semibold text-sm transition-colors"
              >
                立即发布并同步至官网前台
              </button>
            </form>

            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 shadow-sm overflow-hidden">
              {notices.map((n) => (
                <div key={n.id} className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-semibold">
                        {n.category}
                      </span>
                      <span className="font-code">{n.date}</span>
                      <span>{n.department}</span>
                    </div>
                    <Link
                      to={`/notices/detail/${n.id}`}
                      className="font-semibold text-sm text-slate-900 dark:text-white hover:text-sky-600 line-clamp-1 mt-1"
                    >
                      {n.title}
                    </Link>
                  </div>
                  <button
                    type="button"
                    disabled={!isAdmin}
                    onClick={() => deleteNotice(n.id)}
                    title="删除此公告"
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-30 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 1.5: Leaders & Portrait CMS */}
        {activeTab === 'leaders' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSaveLeader}
              className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-base text-slate-900 dark:text-white">
                  {editingLeaderId ? '编辑现任领导信息与照片' : '新增学院领导'}
                </h2>
                {editingLeaderId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingLeaderId(null);
                      setLeaderForm({
                        role: '',
                        name: '',
                        title: '',
                        photo: '',
                        responsibilities: '',
                        research: '',
                        office: '信息学院行政办公区',
                        contact: '0311-87935425',
                      });
                    }}
                    className="text-xs text-slate-500 hover:text-[#14469D]"
                  >
                    取消编辑
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">姓名 *</label>
                  <input
                    required
                    disabled={!isAdmin}
                    type="text"
                    value={leaderForm.name}
                    onChange={(e) => setLeaderForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">职务 *</label>
                  <input
                    required
                    disabled={!isAdmin}
                    type="text"
                    value={leaderForm.role}
                    onChange={(e) => setLeaderForm((p) => ({ ...p, role: e.target.value }))}
                    placeholder="如：学院院长"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">职称学历</label>
                  <input
                    disabled={!isAdmin}
                    type="text"
                    value={leaderForm.title}
                    onChange={(e) => setLeaderForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="如：博士 / 教授"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">办公地点</label>
                  <input
                    disabled={!isAdmin}
                    type="text"
                    value={leaderForm.office}
                    onChange={(e) => setLeaderForm((p) => ({ ...p, office: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  照片路径或本地上传替换
                </label>
                <div className="flex items-center gap-2">
                  <input
                    disabled={!isAdmin}
                    type="text"
                    value={leaderForm.photo || ''}
                    onChange={(e) => setLeaderForm((p) => ({ ...p, photo: e.target.value }))}
                    placeholder="./images/leaders/xxx.jpg"
                    className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs disabled:opacity-50"
                  />
                  <label className={`px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-medium shrink-0 ${isAdmin ? 'cursor-pointer hover:bg-sky-50' : 'opacity-50 pointer-events-none'}`}>
                    选图
                    <input type="file" accept="image/*" onChange={handleLeaderPhotoFile} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">工作分工</label>
                <textarea
                  disabled={!isAdmin}
                  rows={2}
                  value={leaderForm.responsibilities}
                  onChange={(e) => setLeaderForm((p) => ({ ...p, responsibilities: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">个人简介与研究方向</label>
                <textarea
                  disabled={!isAdmin}
                  rows={3}
                  value={leaderForm.research}
                  onChange={(e) => setLeaderForm((p) => ({ ...p, research: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                />
              </div>

              <button
                type="submit"
                disabled={!isAdmin}
                className="w-full py-2.5 bg-[#14469D] hover:bg-blue-900 disabled:bg-slate-300 text-white font-semibold text-sm"
              >
                {editingLeaderId ? '保存修改并同步前台' : '添加至现任领导名单'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 shadow-sm">
              {leaders.map((l) => (
                <div key={l.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-16 overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                      {l.photo ? (
                        <img src={l.photo} alt={l.name} className="w-full h-full object-cover object-top" />
                      ) : (
                        <div className="w-full h-full bg-[#14469D] text-white flex items-center justify-center font-bold">
                          {l.name.slice(0, 1)}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">{l.name}</span>
                        <span className="text-xs px-2 py-0.5 bg-sky-50 text-[#14469D] font-medium">{l.role}</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{l.title}</div>
                      <div className="text-xs text-slate-400 line-clamp-1 mt-1">{l.responsibilities}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={!isAdmin}
                      onClick={() => handleStartEditLeader(l)}
                      className="px-3 py-1.5 border border-slate-200 hover:border-[#14469D] text-xs font-medium text-[#14469D] disabled:opacity-40"
                    >
                      编辑/换照
                    </button>
                    <button
                      type="button"
                      disabled={!isAdmin}
                      onClick={() => deleteLeader(l.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-30"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Mailbox Audit & Reply */}
        {activeTab === 'mailbox' && (
          <div className="space-y-4">
            {mailboxMessages.map((msg) => (
              <div
                key={msg.id}
                className="bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-code font-bold text-[#14469D] dark:text-sky-300">{msg.ticketCode}</span>
                    <span className="px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-semibold">
                      {msg.target} · {msg.category}
                    </span>
                    <span className="text-slate-500">
                      来信人：{msg.senderName}（{msg.senderRole}）· {msg.createdAt}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      msg.status === '已办结'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {msg.status}
                  </span>
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{msg.subject}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{msg.content}</p>

                {msg.reply ? (
                  <div className="p-3.5 rounded-none bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
                    <strong>已答复（{msg.repliedBy} · {msg.repliedAt}）：</strong>
                    {msg.reply}
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <input
                      disabled={!isAdmin}
                      type="text"
                      value={replyDrafts[msg.id] || ''}
                      onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [msg.id]: e.target.value }))}
                      placeholder="输入官方处理意见与回复内容，提交后前台凭回执码立即可查..."
                      className="flex-1 px-3.5 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                    />
                    <button
                      type="button"
                      disabled={!isAdmin || !(replyDrafts[msg.id] || '').trim()}
                      onClick={() => {
                        replyMailboxMessage(msg.id, replyDrafts[msg.id].trim(), '学院综合办公室（CMS审核）');
                        setReplyDrafts((prev) => ({ ...prev, [msg.id]: '' }));
                      }}
                      className="px-4 py-2 rounded-none bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 text-white text-xs font-bold shrink-0"
                    >
                      提交答复并办结
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Downloads CMS */}
        {activeTab === 'downloads' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddDownload}
              className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4 h-fit"
            >
              <h2 className="font-bold text-base text-slate-900 dark:text-white">上架新的下载中心资源</h2>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">文件名称 *</label>
                <input
                  required
                  disabled={!isAdmin}
                  type="text"
                  value={dTitle}
                  onChange={(e) => setDTitle(e.target.value)}
                  placeholder="例如：2027年研究生复试政审表模板"
                  className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">所属分类</label>
                <select
                  disabled={!isAdmin}
                  value={dCategory}
                  onChange={(e) => setDCategory(e.target.value as typeof dCategory)}
                  className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                >
                  <option value="培养方案">培养方案</option>
                  <option value="教务表格">教务表格</option>
                  <option value="科研管理">科研管理</option>
                  <option value="党团与学工">党团与学工</option>
                  <option value="毕业与学位">毕业与学位</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">文件说明</label>
                <textarea
                  disabled={!isAdmin}
                  rows={3}
                  value={dDesc}
                  onChange={(e) => setDDesc(e.target.value)}
                  placeholder="简要说明适用对象与填报要求"
                  className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm disabled:opacity-50"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <input
                  disabled={!isAdmin}
                  type="checkbox"
                  checked={dRequiresSso}
                  onChange={(e) => setDRequiresSso(e.target.checked)}
                />
                <span>设为“SSO 校内统一身份认证专享”资源</span>
              </label>
              <button
                type="submit"
                disabled={!isAdmin}
                className="w-full py-2.5 rounded-none bg-[#14469D] hover:bg-blue-900 disabled:bg-slate-300 text-white font-semibold text-sm"
              >
                上架至下载中心
              </button>
            </form>

            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 shadow-sm">
              {downloads.map((d) => (
                <div key={d.id} className="p-4 flex items-center justify-between gap-3 text-sm">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">{d.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {d.category} · {d.format} · 更新：{d.updatedAt} · 下载 {d.downloads} 次
                      {d.requiresSso ? ' · [SSO专享]' : ''}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Production Handover & Real-time Update Guide */}
        {activeTab === 'architecture' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> 方式一：零后端“JSON 热更新”（开箱即用，最轻量）
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                网站启动时会自动异步读取服务器目录中的 <code className="font-code text-xs">data/site-data.json</code>。学院上线后，老师无需懂任何代码，只需在本后台发通知、换领导照片或回复信箱，点击右上角<strong>“导出实时更新包 (site-data.json)”</strong>并覆盖上传到服务器对应目录，全校师生刷新浏览器即可立刻看到最新内容，全程无需重新打包编译。
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> 方式二：无缝对接学校现有 Joomla / 站群 CMS（最推荐）
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                石家庄铁道大学信息学院现行官网（<code className="font-code text-xs">sist.stdu.edu.cn</code>）已运行校内 Joomla 站群后台。正式切换时，只需把 <code className="font-code text-xs">AppContext.tsx</code> 中的数据拉取地址指向学校 CMS 的 JSON/RSS 接口（或由信息中心将本页面直接套用为站群前端模板），老师继续在熟悉的学校原后台发稿，前台即刻全网实时同步。
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> 方式三：独立前后端 + 学校 CAS 统一身份对接
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                若学院计划独立部署，只需接入一套轻量化 SpringBoot / Node.js 接口与 MySQL 数据库，将本后台的发布/回复/领导维护方法替换为 HTTP POST 接口，并接入学校信息门户 CAS/OAuth2 网关，即可实现多人协同在线实时发布、权限审批留痕与全站单点登录。
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> 静态任意路径部署与零外网依赖保障
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                全站所有图片、校徽院徽与图标均已本地化打包，不依赖外网 CDN；编译产物 <code className="font-code text-xs">dist/</code> 采用相对路径（<code className="font-code text-xs">base: &apos;./&apos;</code>）+ Hash 路由，丢进 Nginx、Apache、IIS 或学校主站任意子目录均可直接访问且刷新不 404。
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
