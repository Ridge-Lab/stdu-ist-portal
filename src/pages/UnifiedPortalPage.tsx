import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Home, KeyRound, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';

/**
 * 简洁克制的校内常用服务聚合页（仅在点击个人账号或从链接进入时展示，无多余口号文案）
 */
export const UnifiedPortalPage: React.FC = () => {
  const { user, setIsSsoModalOpen, logout } = useApp();

  const campusServices = [
    {
      title: '学校教务管理系统',
      desc: '本科生选课、课表查询、成绩单打印与学籍异动办理',
      url: 'https://jwc.stdu.edu.cn',
      external: true,
    },
    {
      title: '学校信息门户（OA 与财务）',
      desc: '校内公文审批、财务网上报销、人事信息与校园一卡通',
      url: 'https://my.stdu.edu.cn',
      external: true,
    },
    {
      title: '学校研究生学院系统',
      desc: '研究生培养计划、开题答辩、学位申请与导师选课管理',
      url: 'https://yjs.stdu.edu.cn',
      external: true,
    },
    {
      title: '学院表格与下载中心',
      desc: '培养方案、调停课备案表、实验与科研常用文档模板下载',
      url: '/disclosure/downloads',
      external: false,
    },
    {
      title: '院长、书记信箱',
      desc: '面向全院师生的建议反馈、事务咨询与在线回执查询',
      url: '/mailbox',
      external: false,
    },
    {
      title: '学院常用办事指南',
      desc: '用印申请、经费报销、调停课及学生证明办理流程说明',
      url: '/disclosure/guides',
      external: false,
    },
  ];

  return (
    <div className="min-h-[75vh] bg-white">
      <section className="relative w-full h-[250px] sm:h-[310px] xl:h-[340px] overflow-hidden bg-[#13224B] text-white">
        <img
          src="./images/stdu-modern-tower.jpg"
          alt="个人中心与校内服务"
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
              <span className="text-white">个人中心与校内服务</span>
            </div>
            <h1 className="text-[28px] sm:text-[38px] font-normal tracking-wide">个人中心与校内服务</h1>
            <span className="block w-11 h-[3px] bg-[#DF9A36] mt-3.5 mb-2.5" />
            <p className="text-[14px] sm:text-[15px] text-white/85">
              石家庄铁道大学信息科学与技术学院校内业务系统与常用服务导航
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

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 space-y-10">
        {/* Account Session Status */}
        <div className="border border-[#E5E8F0] bg-[#FAFBFD] p-6">
          {user ? (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-medium text-[#222222]">{user.name}</h2>
                  <span className="text-xs px-2.5 py-0.5 bg-[#E9EEF9] text-[#243E8E]">
                    {user.roleLabel}
                  </span>
                </div>
                <div className="text-sm text-[#666666]">
                  账号：{user.account} ｜ 所属单位：{user.department}
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#243E8E] text-white text-xs hover:bg-[#192E6E]"
                  >
                    <Settings className="w-4 h-4" /> 内容管理后台
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="px-4 py-2 border border-[#CCCCCC] text-[#555555] text-xs hover:border-[#243E8E] hover:text-[#243E8E]"
                >
                  退出登录
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-medium text-[#222222]">统一身份认证登录</h2>
                <p className="text-sm text-[#666666] mt-1">
                  登录校园统一身份账号后，可直接访问校内表格下载、实名信箱及对应权限服务。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSsoModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#243E8E] hover:bg-[#192E6E] text-white text-sm shrink-0"
              >
                <KeyRound className="w-4 h-4" /> 登录校园账号
              </button>
            </div>
          )}
        </div>

        {/* Clean Borderless Academic Service List */}
        <div>
          <h2 className="text-xl font-normal text-[#222222] mb-2">校内常用系统与服务</h2>
          <span className="block w-10 h-[3px] bg-[#243E8E] mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campusServices.map((svc) =>
              svc.external ? (
                <a
                  key={svc.title}
                  href={svc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group border-t-2 border-[#E5E8F0] hover:border-[#243E8E] bg-[#FAFBFD] hover:bg-white p-6 transition-colors flex flex-col justify-between min-h-[148px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-medium text-[#222222] group-hover:text-[#243E8E]">
                        {svc.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#999999] group-hover:text-[#243E8E] shrink-0" />
                    </div>
                    <p className="text-sm text-[#666666] mt-2.5 leading-relaxed">{svc.desc}</p>
                  </div>
                </a>
              ) : (
                <Link
                  key={svc.title}
                  to={svc.url}
                  className="group border-t-2 border-[#E5E8F0] hover:border-[#243E8E] bg-[#FAFBFD] hover:bg-white p-6 transition-colors flex flex-col justify-between min-h-[148px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-medium text-[#222222] group-hover:text-[#243E8E]">
                        {svc.title}
                      </h3>
                      <span className="text-sm text-[#999999] group-hover:text-[#243E8E]">→</span>
                    </div>
                    <p className="text-sm text-[#666666] mt-2.5 leading-relaxed">{svc.desc}</p>
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
