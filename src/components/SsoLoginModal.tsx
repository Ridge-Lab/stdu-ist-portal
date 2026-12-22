import React, { useState } from 'react';
import { CheckCircle2, KeyRound, Lock, ShieldCheck, User, X } from 'lucide-react';
import { SSO_DEMO_ACCOUNTS, useApp } from '../context/AppContext';
import { IstLogoMark } from './BrandEmblem';

export const SsoLoginModal: React.FC = () => {
  const { isSsoModalOpen, setIsSsoModalOpen, loginWithPreset, loginWithCredentials } = useApp();
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isSsoModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginWithCredentials(account, password);
    if (!res.ok) {
      setError(res.error || '登录失败');
    } else {
      setError('');
      setAccount('');
      setPassword('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      onClick={() => setIsSsoModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="石家庄铁道大学统一身份认证（SSO）"
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-none shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0C2D6B] border-b-2 border-[#E2CA5B] px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IstLogoMark className="w-10 h-10" />
            <div>
              <h3 className="font-bold text-base">统一身份认证中心（SSO 单点登录）</h3>
              <p className="text-xs text-sky-200 mt-0.5">
                一次登录，全站通行 · 彻底告别教务/OA/信箱/下载重复验证
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsSsoModalOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
            aria-label="关闭登录窗口"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Quick 1-click Demo Accounts for Judges */}
          <div className="rounded-none bg-sky-50/90 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#14469D] dark:text-sky-300 mb-2.5">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>评委与师生一键体验（模拟校内 CAS / OAuth 2.0 统一认证令牌）</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(['student', 'faculty', 'admin'] as const).map((role) => {
                const acc = SSO_DEMO_ACCOUNTS[role];
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => loginWithPreset(role)}
                    className="text-left p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-sky-200/80 dark:border-slate-700 hover:border-sky-500 hover:shadow-sm transition-all group"
                  >
                    <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-sky-600">
                      {acc.roleLabel}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-code">
                      {acc.account}
                    </div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> 一键免密体验
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Standard Credential Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                学号 / 工号 / 管理员账号
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  placeholder="例如：2024120201 / T1986042 / admin"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-none border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                统一认证密码
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="学生/教师测试密码：stdu2026，管理员：admin2026"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-none border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {error && (
              <div className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-lg border border-red-200 dark:border-red-900">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-none bg-[#14469D] hover:bg-blue-900 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <KeyRound className="w-4 h-4" /> 登录统一身份认证中心
            </button>
          </form>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
            技术架构说明：本项目采用前端会话令牌机制完整演示 SSO 单点登录状态同步；正式部署至校园网时，仅需将登录入口重定向至学校 CAS 3.0 / OAuth2 统一认证网关即可实现与教务、OA、财务系统的真单点互通。
          </p>
        </div>
      </div>
    </div>
  );
};
