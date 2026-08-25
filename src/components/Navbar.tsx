import React from 'react';
import { ShieldAlert, MapPin, PlusCircle, ListFilter, UserCheck, AlertTriangle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'report' | 'map' | 'list' | 'my';
  setActiveTab: (tab: 'report' | 'map' | 'list' | 'my') => void;
  reportCount: number;
  myReportCount: number;
  onOpenReportForm: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  reportCount,
  myReportCount,
  onOpenReportForm
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('map')} 
            className="flex items-center gap-3 cursor-pointer group"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">클린스팟</span>
                <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">환경지킴이</span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">시민 참여형 환경 오염 스마트 신고</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/60">
            <button
              id="nav-tab-map"
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'map'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <MapPin className="w-4 h-4 text-emerald-600" />
              오염 지도
              <span className="text-xs bg-slate-100 px-1.5 py-0.5 rounded-full text-slate-500 border border-slate-200">
                {reportCount}
              </span>
            </button>

            <button
              id="nav-tab-list"
              onClick={() => setActiveTab('list')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'list'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <ListFilter className="w-4 h-4 text-emerald-600" />
              제보 목록
            </button>

            <button
              id="nav-tab-my"
              onClick={() => setActiveTab('my')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'my'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <UserCheck className="w-4 h-4 text-emerald-600" />
              내 신고 현황
              {myReportCount > 0 && (
                <span className="text-xs bg-emerald-600 text-white px-1.5 py-0.2 rounded-full font-bold">
                  {myReportCount}
                </span>
              )}
            </button>
          </nav>

          {/* Primary Action Button */}
          <div className="flex items-center gap-2">
            <button
              id="open-report-form-btn"
              onClick={onOpenReportForm}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-md shadow-emerald-600/20 hover:shadow-lg hover:shadow-emerald-600/30 transition-all transform active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>오염 신고하기</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation bar at bottom of header */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-100 text-xs">
          <button
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg font-medium ${
              activeTab === 'map' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-600'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            오염 지도 ({reportCount})
          </button>
          <button
            onClick={() => setActiveTab('list')}
            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg font-medium ${
              activeTab === 'list' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-600'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            제보 목록
          </button>
          <button
            onClick={() => setActiveTab('my')}
            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg font-medium ${
              activeTab === 'my' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-600'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            내 신고 ({myReportCount})
          </button>
        </div>
      </div>
    </header>
  );
};
