import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Home } from 'lucide-react';

/**
 * 极简克制的右下角返回工具（仅在滚动后或内页出现，避免遮挡画面、零多余浮窗感）
 */
export const FloatingQuickDock: React.FC = () => {
  const location = useLocation();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = location.pathname === '/';
  if (!showTop && isHome) return null;

  return (
    <div className="fixed right-3 bottom-4 sm:right-5 sm:bottom-6 z-40 flex flex-col bg-white/92 backdrop-blur-xs border border-[#DCDCDC] shadow-sm divide-y divide-[#EEEEEE]">
      {!isHome && (
        <Link
          to="/"
          title="返回学院首页"
          className="hidden lg:flex w-10 h-10 bg-[#14469D] hover:bg-[#0C2D6B] text-white items-center justify-center transition-colors"
        >
          <Home className="w-4 h-4" />
        </Link>
      )}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="返回顶部"
          className="w-9 h-9 sm:w-10 sm:h-10 hover:bg-[#14469D] hover:text-white text-[#555555] flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
