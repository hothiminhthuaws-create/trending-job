
import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Search, 
  TrendingUp, 
  DollarSign, 
  Settings, 
  Menu, 
  Bell, 
  LogOut,
  ChevronRight,
  Briefcase
} from 'lucide-react';
import { MarketAnalysisPage } from './pages/MarketAnalysisPage';
import { JobMarketSearchPage } from './pages/JobMarketSearchPage';
import { SalaryIntelligencePage } from './pages/SalaryIntelligencePage';
import { useStore } from './store/useStore';
import { cn } from './lib/utils';

const queryClient = new QueryClient();

type PageType = 'analysis' | 'search' | 'salary' | 'settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('analysis');
  const { isSidebarOpen, toggleSidebar } = useStore();

  const menuItems = [
    { id: 'analysis', label: 'Phân tích thị trường', icon: LayoutDashboard },
    { id: 'search', label: 'Tìm kiếm việc làm', icon: Search },
    { id: 'salary', label: 'Công cụ lương', icon: DollarSign },
    { id: 'settings', label: 'Cấu hình hệ thống', icon: Settings },
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans">
        {/* Sidebar */}
        <AnimatePresence>
          {(isSidebarOpen || window.innerWidth > 1024) && (
            <>
              <motion.aside 
                initial={window.innerWidth < 1024 ? { x: -260 } : false}
                animate={{ x: 0 }}
                exit={{ x: -260 }}
                className={cn(
                  "fixed inset-y-0 left-0 z-50 bg-white/95 backdrop-blur-xl border-r border-slate-200 transition-all duration-300 lg:static lg:bg-white/80",
                  isSidebarOpen ? "w-64" : "w-20",
                  !isSidebarOpen && "hidden lg:flex"
                )}
              >
                <div className="flex flex-col h-full">
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.4)]">
                        <Briefcase className="text-white w-5 h-5" />
                      </div>
                      {isSidebarOpen && <span className="font-bold text-xl tracking-tighter">CareerIntel</span>}
                    </div>
                    {window.innerWidth < 1024 && (
                      <button onClick={toggleSidebar} className="lg:hidden p-2 text-slate-400">
                        <LogOut className="w-4 h-4 rotate-180" />
                      </button>
                    )}
                  </div>

                  <nav className="flex-1 px-4 space-y-1">
                    {menuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setCurrentPage(item.id as PageType);
                          if (window.innerWidth < 1024) toggleSidebar();
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-xl transition-all group",
                          currentPage === item.id 
                            ? "bg-indigo-50 text-indigo-600 shadow-sm border border-indigo-100" 
                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        )}
                      >
                        <item.icon className={cn(
                          "w-5 h-5 transition-transform group-hover:scale-110",
                          currentPage === item.id ? "text-indigo-600" : "text-slate-400"
                        )} />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="font-medium">{item.label}</span>}
                      </button>
                    ))}
                  </nav>

                  <div className="p-4 border-t border-slate-100">
                    <button 
                      onClick={toggleSidebar}
                      className="w-full flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-50 rounded-xl transition-all"
                    >
                      <Menu className="w-5 h-5" />
                      {isSidebarOpen && <span className="font-medium">Thu gọn</span>}
                    </button>
                  </div>
                </div>
              </motion.aside>
              {isSidebarOpen && window.innerWidth < 1024 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={toggleSidebar}
                  className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
                />
              )}
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 transition-all duration-300 overflow-y-auto">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleSidebar}
                className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest hidden xs:block">Hệ thống phân tích v2.4</h2>
                <h1 className="text-sm sm:text-lg font-semibold text-slate-900">
                  {menuItems.find(m => m.id === currentPage)?.label}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden lg:flex items-center gap-4 text-[11px] text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="status-dot status-online"></span> Redis: Kết nối
                </div>
                <div className="flex items-center gap-2">
                  <span className="status-dot status-online"></span> Tiến trình: 4 Đang chạy
                </div>
              </div>

              <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>

              <div className="flex items-center gap-4">
                <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-all relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-semibold">CT</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-tight">Kỹ sư trưởng</p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                    CT
                  </div>
                </div>
              </div>
            </div>
          </header>

          <div className="p-8 max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {currentPage === 'analysis' && <MarketAnalysisPage />}
                {currentPage === 'search' && <JobMarketSearchPage />}
                {currentPage === 'salary' && <SalaryIntelligencePage />}
                {currentPage === 'settings' && (
                  <div className="bento-item p-12 text-center shadow-sm">
                    <Settings className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                    <h2 className="text-2xl font-bold mb-2">Cấu hình</h2>
                    <p className="text-slate-500">Quản lý trình thu thập dữ liệu và khóa API tại đây.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </QueryClientProvider>
  );
}
