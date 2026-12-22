import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Printer, Share2 } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/navigation';
import { useApp } from '../context/AppContext';
import { SubPageLayout } from '../components/SubPageLayout';

export const NoticeDetailPage: React.FC = () => {
  const { id } = useParams();
  const { notices, showToast } = useApp();
  const section = MAIN_NAVIGATION.find((n) => n.id === 'notices')!;
  const notice = notices.find((n) => n.id === id) || notices[0];

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    showToast('已复制当前文章链接，可直接分享。', 'info');
  };

  const handleDownloadAttachment = () => {
    if (!notice.attachmentName) return;
    const blob = new Blob(
      [
        `石家庄铁道大学信息科学与技术学院 · 通知附件\n标题：${notice.title}\n附件名：${notice.attachmentName}\n\n${notice.content.join('\n\n')}`,
      ],
      { type: 'text/plain;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${notice.attachmentName}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`已下载附件：${notice.attachmentName}`, 'success');
  };

  return (
    <SubPageLayout
      section={section}
      activeSubId={notice.section}
      customTitle="正文阅读"
      customBreadcrumb="正文阅读"
      customSubtitle="石家庄铁道大学信息科学与技术学院新闻动态与通知公告"
    >
      {/* Centered Tsinghua Editorial Reading Column */}
      <article className="max-w-[880px] mx-auto space-y-8">
        <div className="flex items-center justify-between gap-3 text-[14px]">
          <Link
            to={`/notices/${notice.section}`}
            className="inline-flex items-center gap-1.5 text-[#1E3C87] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> 返回栏目列表
          </Link>
          <div className="flex items-center gap-4 text-[#777777]">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 hover:text-[#1E3C87] transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" /> 分享
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 hover:text-[#1E3C87] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> 打印
            </button>
          </div>
        </div>

        <header className="border-b border-[#E5E8F0] pb-7 space-y-4">
          <h1 className="text-[24px] sm:text-[32px] font-normal text-[#111111] leading-[1.4]">
            {notice.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[13.5px] text-[#888888]">
            <span>来源：{notice.department}</span>
            <span className="font-num">发布时间：{notice.date}</span>
            <span>阅读量：{notice.views}</span>
          </div>
        </header>

        {(notice.eventTime || notice.location) && (
          <div className="bg-[#FAFBFD] border-l-[3px] border-[#1E3C87] px-5 py-4 flex flex-wrap gap-x-8 gap-y-2 text-[14.5px] text-[#333333]">
            {notice.eventTime && (
              <div>
                <span className="text-[#777777]">活动时间：</span>
                {notice.eventTime}
              </div>
            )}
            {notice.location && (
              <div>
                <span className="text-[#777777]">地点：</span>
                {notice.location}
              </div>
            )}
          </div>
        )}

        {notice.image && (
          <figure className="space-y-3">
            <div className="overflow-hidden bg-[#F4F5F8]">
              <img
                src={notice.image}
                alt={notice.imageCaption || notice.title}
                className="w-full max-h-[540px] object-cover object-center"
              />
            </div>
            {notice.imageCaption && (
              <figcaption className="text-center text-[13.5px] text-[#777777]">
                {notice.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        <div className="space-y-5 text-[16px] text-[#333333] leading-[2.0]">
          {notice.content.map((para, idx) => (
            <p key={idx} className="indent-8">
              {para}
            </p>
          ))}
        </div>

        {notice.attachmentName && (
          <div className="pt-8 border-t border-[#E5E8F0]">
            <div className="bg-[#FAFBFD] border border-[#E5E8F0] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[12.5px] text-[#888888]">相关附件</div>
                <div className="text-[15px] font-medium text-[#111111] mt-0.5">
                  {notice.attachmentName}
                </div>
              </div>
              <button
                type="button"
                onClick={handleDownloadAttachment}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#1E3C87] hover:bg-[#152D6B] text-white text-[13.5px] transition-colors"
              >
                <Download className="w-4 h-4" /> 下载附件
              </button>
            </div>
          </div>
        )}
      </article>
    </SubPageLayout>
  );
};
