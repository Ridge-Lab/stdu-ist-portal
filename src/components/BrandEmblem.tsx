import React from 'react';

interface BrandEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
  showSubtitles?: boolean;
}

/**
 * 官方石家庄铁道大学校徽（源自学校官方标准形象）
 */
export const StduUniversityEmblem: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <img
    src="./images/stdu-emblem.png"
    alt="石家庄铁道大学校徽"
    className={`${className} object-contain shrink-0 select-none`}
  />
);

/**
 * 官方石家庄铁道大学信息科学与技术学院院徽（SIST，源自 sist.stdu.edu.cn 官方标准形象）
 */
export const IstLogoMark: React.FC<{ className?: string; inverted?: boolean }> = ({
  className = 'w-11 h-11',
}) => (
  <img
    src="./images/sist-emblem.png"
    alt="石家庄铁道大学信息科学与技术学院院徽"
    className={`${className} object-contain shrink-0 select-none`}
  />
);

/**
 * 校院双徽标 + 官方书法校名组合（解决痛点1：强化学院专属 Logo 露出与辨识度）
 */
export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  size = 'md',
  inverted = false,
  showSubtitles = false,
}) => {
  const emblemSize =
    size === 'sm'
      ? 'w-8 h-8 sm:w-9 sm:h-9'
      : size === 'lg'
      ? 'w-11 h-11 sm:w-14 sm:h-14'
      : 'w-8 h-8 sm:w-11 sm:h-11';
  const wordmarkHeight = size === 'sm' ? 'h-6' : size === 'lg' ? 'h-9' : 'h-7';

  return (
    <div className="flex items-center gap-1.5 sm:gap-2.5 select-none min-w-0">
      {/* 校徽 + 院徽 双徽标醒目并列 */}
      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        <StduUniversityEmblem className={emblemSize} />
        <IstLogoMark className={emblemSize} />
      </div>

      {/* 官方书法校名 + 信息科学与技术学院 */}
      <div className="flex items-center gap-2 sm:gap-2.5 pl-0.5 sm:pl-1 min-w-0">
        <div
          className={`hidden sm:flex flex-col justify-center pr-2.5 border-r shrink-0 ${
            inverted ? 'border-white/25' : 'border-slate-300 dark:border-slate-700'
          }`}
        >
          <img
            src={inverted ? './images/stdu-wordmark-white.png' : './images/stdu-wordmark-navy.png'}
            alt="石家庄铁道大学"
            className={`${wordmarkHeight} w-auto object-contain block`}
          />
        </div>

        <div className="flex flex-col leading-tight min-w-0">
          <span
            className={`font-bold tracking-wide whitespace-nowrap ${
              size === 'lg' ? 'text-lg sm:text-2xl' : 'text-[15px] sm:text-[18px]'
            } ${inverted ? 'text-white' : 'text-[#14469D]'}`}
          >
            信息科学与技术学院
          </span>
          {showSubtitles && (
            <span
              className={`sm:hidden text-[11px] tracking-wider mt-0.5 whitespace-nowrap ${
                inverted ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              石家庄铁道大学
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
