import React from 'react';

/**
 * 精致校园建筑轮廓 + 铁道拱桥几何线稿背景（替代沉闷纯色深蓝底）
 * 用于页脚及内页横幅的典雅建筑质感底纹
 */
export const ArchitecturalSilhouette: React.FC<{ className?: string }> = ({
  className = 'absolute inset-0 w-full h-full pointer-events-none select-none',
}) => (
  <svg
    viewBox="0 0 1440 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMax slice"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle radial glow depth */}
    <defs>
      <linearGradient id="arch-line-grad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.03" />
        <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.16" />
        <stop offset="70%" stopColor="#93C5FD" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
      </linearGradient>
    </defs>

    {/* Sweeping graceful railway / orbital curves */}
    <path
      d="M-40 245 Q 380 155, 760 225 T 1480 170"
      stroke="url(#arch-line-grad)"
      strokeWidth="1.2"
    />
    <path
      d="M-40 262 Q 420 185, 820 242 T 1480 198"
      stroke="url(#arch-line-grad)"
      strokeWidth="0.8"
      strokeDasharray="4 5"
    />

    {/* Left-center campus main academic building line-art elevation */}
    <g stroke="url(#arch-line-grad)" strokeWidth="1.1">
      {/* Main central tower & eaves */}
      <path d="M520 280 V120 H560 V92 H600 V74 H740 V92 H780 V120 H820 V280" />
      <path d="M585 74 L670 46 L755 74" />
      <line x1="560" y1="120" x2="780" y2="120" />
      <line x1="520" y1="158" x2="820" y2="158" />
      <line x1="520" y1="196" x2="820" y2="196" />
      <line x1="520" y1="234" x2="820" y2="234" />
      {/* Classical facade pillars & window rhythm */}
      <line x1="560" y1="120" x2="560" y2="280" />
      <line x1="600" y1="92" x2="600" y2="280" />
      <line x1="635" y1="92" x2="635" y2="280" />
      <line x1="670" y1="74" x2="670" y2="280" />
      <line x1="705" y1="92" x2="705" y2="280" />
      <line x1="740" y1="92" x2="740" y2="280" />
      <line x1="780" y1="120" x2="780" y2="280" />

      {/* Left wing building */}
      <path d="M350 280 V156 H520" />
      <line x1="350" y1="192" x2="520" y2="192" />
      <line x1="350" y1="228" x2="520" y2="228" />
      <line x1="392" y1="156" x2="392" y2="280" />
      <line x1="435" y1="156" x2="435" y2="280" />
      <line x1="478" y1="156" x2="478" y2="280" />

      {/* Right wing + arched viaduct heritage motif */}
      <path d="M820 156 H990 V280" />
      <line x1="820" y1="192" x2="990" y2="192" />
      <line x1="820" y1="228" x2="990" y2="228" />
      <line x1="862" y1="156" x2="862" y2="280" />
      <line x1="905" y1="156" x2="905" y2="280" />
      <line x1="948" y1="156" x2="948" y2="280" />

      {/* Distant railway viaduct arches on far right */}
      <path d="M990 218 H1380" />
      <path d="M1010 280 V248 A26 26 0 0 1 1062 248 V280" />
      <path d="M1082 280 V248 A26 26 0 0 1 1134 248 V280" />
      <path d="M1154 280 V248 A26 26 0 0 1 1206 248 V280" />
      <path d="M1226 280 V248 A26 26 0 0 1 1278 248 V280" />
      <path d="M1298 280 V248 A26 26 0 0 1 1350 248 V280" />
    </g>

    {/* Subtle geometric data nodes */}
    <g fill="#FFFFFF" fillOpacity="0.14">
      <circle cx="670" cy="46" r="2.5" />
      <circle cx="520" cy="120" r="2" />
      <circle cx="820" cy="120" r="2" />
      <circle cx="990" cy="156" r="2" />
      <circle cx="350" cy="156" r="2" />
    </g>
  </svg>
);
