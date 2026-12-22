import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Home,
  Mail,
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MailboxMessage } from '../types';

export const MailboxPage: React.FC = () => {
  const { user, setIsSsoModalOpen, mailboxMessages, submitMailboxMessage } = useApp();

  const [target, setTarget] = useState<'院长信箱' | '党委书记信箱'>('院长信箱');
  const [category, setCategory] = useState<MailboxMessage['category']>('教学培养');
  const [senderName, setSenderName] = useState(user?.name || '');
  const [senderRole, setSenderRole] = useState(user?.roleLabel || '在校本科生');
  const [contact, setContact] = useState(user?.email || '');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [lastTicket, setLastTicket] = useState<MailboxMessage | null>(null);

  const [lookupCode, setLookupCode] = useState('');
  const [lookupResult, setLookupResult] = useState<MailboxMessage | 'not-found' | null>(null);

  useEffect(() => {
    if (user) {
      setSenderName(user.name);
      setSenderRole(user.roleLabel);
      setContact(user.email);
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !subject.trim() || !content.trim()) return;
    const created = submitMailboxMessage({
      target,
      category,
      senderName: senderName.trim(),
      senderRole,
      senderId: user?.account,
      contact: contact.trim() || '未填写',
      subject: subject.trim(),
      content: content.trim(),
      isPublic,
    });
    setLastTicket(created);
    setLookupCode(created.ticketCode);
    setLookupResult(created);
    setSubject('');
    setContent('');
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const q = lookupCode.trim().toUpperCase();
    if (!q) return;
    const found = mailboxMessages.find((m) => m.ticketCode.toUpperCase() === q);
    setLookupResult(found || 'not-found');
  };

  const publicReplies = mailboxMessages.filter((m) => m.isPublic);

  return (
    <div className="min-h-[75vh]">
      <section className="relative w-full h-[260px] sm:h-[320px] xl:h-[360px] overflow-hidden bg-[#13224B] text-white">
        <img
          src="./images/stdu-longshan-building.jpg"
          alt="院长、书记在线信箱"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,20,42,0.58) 0%, rgba(16,28,58,0.42) 48%, rgba(12,22,48,0.85) 100%)',
          }}
        />
        <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 sm:px-6 pb-8 sm:pb-11 pt-[88px] xl:pt-[124px] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[13px] text-white/75 mb-3">
              <Link to="/" className="hover:text-white">
                首页
              </Link>
              <span className="opacity-50">/</span>
              <span className="text-white">院长、书记信箱</span>
            </div>
            <h1 className="text-[28px] sm:text-[38px] font-normal tracking-wide">院长、书记在线信箱</h1>
            <span className="block w-11 h-[3px] bg-[#DF9A36] mt-3.5 mb-2.5" />
            <p className="text-[14px] sm:text-[15px] text-white/85 max-w-2xl">
              畅通学院领导与师生、校友、考生家长的直接沟通渠道，提交后生成回执码并可实时查询办理进度。
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/25 text-[13px] shrink-0 self-start md:self-end transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> 返回学院首页
          </Link>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-9 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 7 Cols: Interactive Submission Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">我要写信</h2>
              {user ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> SSO已自动核验：{user.name}（免重登）
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSsoModalOpen(true)}
                  className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                >
                  校内师生可点击 SSO 登录自动填充身份 →
                </button>
              )}
            </div>

            {lastTicket && (
              <div className="p-4 rounded-none bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-900 dark:text-emerald-200 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 信件已成功递交至{lastTicket.target}！
                </div>
                <div>
                  您的专属查询回执码：<strong className="font-code text-base">{lastTicket.ticketCode}</strong>
                </div>
                <p className="text-xs opacity-90">
                  提示：您可以前往 <Link to="/admin" className="underline font-semibold">CMS 运维后台</Link> 模拟管理员实时回复本信件，再回到本页用回执码查看答复效果！
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    收件信箱 *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['院长信箱', '党委书记信箱'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTarget(t)}
                        className={`py-2.5 rounded-none text-xs font-semibold border transition-all ${
                          target === t
                            ? 'bg-[#14469D] text-white border-[#14469D] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    事项类别 *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as MailboxMessage['category'])}
                    className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="教学培养">教学培养</option>
                    <option value="科研平台">科研平台</option>
                    <option value="学生服务">学生服务</option>
                    <option value="网站与信息化">网站与信息化</option>
                    <option value="意见建议">意见建议</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    您的姓名 *
                  </label>
                  <input
                    required
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="请填写真实姓名"
                    className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    您的身份
                  </label>
                  <select
                    value={senderRole}
                    onChange={(e) => setSenderRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="在校本科生">在校本科生</option>
                    <option value="在校研究生">在校研究生</option>
                    <option value="学院教职工">学院教职工</option>
                    <option value="考生/家长">考生/家长</option>
                    <option value="校友/社会访客">校友/社会访客</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    联系邮箱/电话
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="便于及时回访"
                    className="w-full px-3 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  信件主题 *
                </label>
                <input
                  required
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="请简明扼要概括您的问题或建议"
                  className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  详细内容 *
                </label>
                <textarea
                  required
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="请客观详细描述您的诉求、情况说明或建设性意见..."
                  className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                  />
                  <span>同意在脱敏处理后作为公开答复选登展示</span>
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-none bg-[#14469D] hover:bg-blue-900 text-white font-semibold text-sm shadow-md transition-colors"
                >
                  <Send className="w-4 h-4" /> 提交信件并生成回执码
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right 5 Cols: Ticket Lookup + Public Replies */}
        <div className="lg:col-span-5 space-y-6">
          {/* Ticket Progress Tracker */}
          <div className="bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h2 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Search className="w-5 h-5 text-sky-600" /> 信件回执进度查询
            </h2>
            <form onSubmit={handleLookup} className="flex gap-2">
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder="输入回执码，如 IST-2026-1024"
                className="flex-1 px-3.5 py-2 rounded-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-code focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-none bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shrink-0"
              >
                查询
              </button>
            </form>

            {lookupResult === 'not-found' && (
              <p className="text-xs text-red-600 dark:text-red-400">未查询到该回执码，请检查输入是否正确。</p>
            )}

            {lookupResult && lookupResult !== 'not-found' && (
              <div className="p-4 rounded-none bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-code font-bold text-[#14469D] dark:text-sky-300">
                    {lookupResult.ticketCode}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full font-semibold ${
                      lookupResult.status === '已办结'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {lookupResult.status}
                  </span>
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">{lookupResult.subject}</div>
                <p className="text-slate-600 dark:text-slate-300">{lookupResult.content}</p>
                {lookupResult.reply ? (
                  <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    <div className="font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                      官方回复（{lookupResult.repliedBy} · {lookupResult.repliedAt}）：
                    </div>
                    <p className="leading-relaxed">{lookupResult.reply}</p>
                  </div>
                ) : (
                  <div className="pt-2 text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> 学院相关部门正在受理中，请耐心等待。
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Public Selected Replies */}
          <div className="bg-white dark:bg-slate-900 rounded-none border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h2 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-sky-600" /> 公开答复选登
            </h2>
            <div className="space-y-3.5">
              {publicReplies.slice(0, 4).map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-none bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/70 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-semibold">
                      {m.target} · {m.category}
                    </span>
                    <span className="font-code text-slate-400">{m.ticketCode}</span>
                  </div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{m.subject}</div>
                  <p className="text-slate-500 dark:text-slate-400">来信：{m.content}</p>
                  {m.reply && (
                    <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200/70 dark:border-emerald-900/60 text-slate-700 dark:text-slate-200 leading-relaxed">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">回复：</span>
                      {m.reply}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
