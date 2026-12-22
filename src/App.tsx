import React, { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SsoLoginModal } from './components/SsoLoginModal';
import { FloatingQuickDock } from './components/FloatingQuickDock';

import { HomePage } from './pages/HomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { OverviewPage } from './pages/OverviewPage';
import { FacultyPage } from './pages/FacultyPage';
import { FacultyDetailPage } from './pages/FacultyDetailPage';
import { EducationPage } from './pages/EducationPage';
import { ResearchPage } from './pages/ResearchPage';
import { PlatformDetailPage } from './pages/PlatformDetailPage';
import { PartyPage } from './pages/PartyPage';
import { StudentPage } from './pages/StudentPage';
import { NoticesPage } from './pages/NoticesPage';
import { NoticeDetailPage } from './pages/NoticeDetailPage';
import { DisclosurePage } from './pages/DisclosurePage';
import { MailboxPage } from './pages/MailboxPage';
import { SitemapPage } from './pages/SitemapPage';
import { UnifiedPortalPage } from './pages/UnifiedPortalPage';
import { AdminCmsPage } from './pages/AdminCmsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col overflow-x-clip bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />

              {/* 1. 学院概况 (4个二级栏目) */}
              <Route path="/overview" element={<Navigate to="/overview/intro" replace />} />
              <Route path="/overview/:tab" element={<OverviewPage />} />

              {/* 2. 师资队伍 (4个二级栏目 + 教师个人独立主页) */}
              <Route path="/faculty" element={<Navigate to="/faculty/stats" replace />} />
              <Route path="/faculty/profile/:id" element={<FacultyDetailPage />} />
              <Route path="/faculty/:tab" element={<FacultyPage />} />

              {/* 3. 人才培养 (6个二级栏目) */}
              <Route path="/education" element={<Navigate to="/education/undergraduate" replace />} />
              <Route path="/education/:tab" element={<EducationPage />} />

              {/* 4. 科学研究 (5个二级栏目 + 5大平台独立详情页) */}
              <Route path="/research" element={<Navigate to="/research/platforms" replace />} />
              <Route path="/research/platforms/:slug" element={<PlatformDetailPage />} />
              <Route path="/research/:tab" element={<ResearchPage />} />

              {/* 5. 党建工作 (5个二级栏目) */}
              <Route path="/party" element={<Navigate to="/party/committee" replace />} />
              <Route path="/party/:tab" element={<PartyPage />} />

              {/* 6. 学生工作 (5个二级栏目) */}
              <Route path="/student" element={<Navigate to="/student/dynamics" replace />} />
              <Route path="/student/:tab" element={<StudentPage />} />

              {/* 7. 通知公告 (3个二级栏目 + 详情页) */}
              <Route path="/notices" element={<Navigate to="/notices/college" replace />} />
              <Route path="/notices/detail/:id" element={<NoticeDetailPage />} />
              <Route path="/notices/:tab" element={<NoticesPage />} />

              {/* 8. 信息公开 (4个二级栏目) */}
              <Route path="/disclosure" element={<Navigate to="/disclosure/regulations" replace />} />
              <Route path="/disclosure/:tab" element={<DisclosurePage />} />

              {/* 首页高频入口 & 站内检索结果页 */}
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/mailbox" element={<MailboxPage />} />
              <Route path="/sitemap" element={<SitemapPage />} />
              <Route path="/portal" element={<UnifiedPortalPage />} />
              <Route path="/admin" element={<AdminCmsPage />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <SsoLoginModal />
          <FloatingQuickDock />
        </div>
      </HashRouter>
    </AppProvider>
  );
}

export default App;
