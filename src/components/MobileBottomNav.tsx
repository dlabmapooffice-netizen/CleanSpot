import React from 'react';
import { MapPin, ListFilter, Plus, BarChart3, UserCheck } from 'lucide-react';

export type MobileTabType = 'map' | 'list' | 'stats' | 'my';

interface MobileBottomNavProps {
  activeTab: MobileTabType;
  setActiveTab: (tab: MobileTabType) => void;
  onOpenReportForm: () => void;
  reportCount: number;
  myReportCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenReportForm,
  reportCount,
  myReportCount
}) => {
  return (
    <nav className="shrink-0 sticky bottom-0 left-0 right-0 bg-white/98 backdrop-blur-lg border-t border-slate-200/90 z-40 px-2 pt-1.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-[0_-4px_25px_rgba(0,0,0,0.08)] select-none">
      <div className="flex items-center justify-around relative max-w-md mx-auto">
        {/* 1. Map Tab */}
        <button
          type="button"
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all flex-1 min-w-0 touch-manipulation active:scale-95 ${
            activeTab === 'map'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="relative">
            <MapPin className={`w-5 h-5 ${activeTab === 'map' ? 'stroke-[2.5]' : ''}`} />
            {reportCount > 0 && (
              <span className="absolute -top-1 -right-2.5 bg-emerald-600 text-white text-[9px] font-bold px-1 min-w-[15px] h-3.5 rounded-full flex items-center justify-center border border-white">
                {reportCount}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-0.5 tracking-tight font-medium">오염지도</span>
        </button>

        {/* 2. List / Feed Tab */}
        <button
          type="button"
          onClick={() => setActiveTab('list')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all flex-1 min-w-0 touch-manipulation active:scale-95 ${
            activeTab === 'list'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <ListFilter className={`w-5 h-5 ${activeTab === 'list' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[11px] mt-0.5 tracking-tight font-medium">제보피드</span>
        </button>

        {/* 3. Center Elevated FAB: Report Button */}
        <div className="flex-1 flex flex-col items-center justify-center relative -top-3.5 z-50">
          <button
            type="button"
            id="mobile-fab-report-btn"
            onClick={onOpenReportForm}
            aria-label="새 오염 신고하기"
            className="w-13 h-13 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-lg shadow-emerald-600/40 hover:scale-105 active:scale-95 transition-all border-[3px] border-white ring-2 ring-emerald-500/25 touch-manipulation cursor-pointer"
          >
            <Plus className="w-7 h-7 stroke-[3]" />
          </button>
          <span className="text-[10px] font-extrabold text-emerald-700 mt-0.5 tracking-tight">
            신고하기
          </span>
        </div>

        {/* 4. Stats Tab */}
        <button
          type="button"
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all flex-1 min-w-0 touch-manipulation active:scale-95 ${
            activeTab === 'stats'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <BarChart3 className={`w-5 h-5 ${activeTab === 'stats' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[11px] mt-0.5 tracking-tight font-medium">조치현황</span>
        </button>

        {/* 5. My Reports Tab */}
        <button
          type="button"
          onClick={() => setActiveTab('my')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all flex-1 min-w-0 touch-manipulation active:scale-95 ${
            activeTab === 'my'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="relative">
            <UserCheck className={`w-5 h-5 ${activeTab === 'my' ? 'stroke-[2.5]' : ''}`} />
            {myReportCount > 0 && (
              <span className="absolute -top-1 -right-2.5 bg-emerald-600 text-white text-[9px] font-bold px-1 min-w-[15px] h-3.5 rounded-full flex items-center justify-center border border-white">
                {myReportCount}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-0.5 tracking-tight font-medium">내제보</span>
        </button>
      </div>

      {/* Subtle indicator bar */}
      <div className="hidden sm:block w-28 h-1 bg-slate-300 rounded-full mx-auto mt-1" />
    </nav>
  );
};
