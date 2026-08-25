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
    <div className="shrink-0 bg-white/95 backdrop-blur-md border-t border-slate-200/80 z-30 pt-1.5 pb-2 px-3 shadow-lg select-none">
      <div className="flex items-center justify-around relative">
        {/* 1. Map Tab */}
        <button
          type="button"
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all flex-1 min-w-0 ${
            activeTab === 'map'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="relative">
            <MapPin className={`w-5 h-5 ${activeTab === 'map' ? 'stroke-[2.5]' : ''}`} />
            {reportCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-emerald-600 text-white text-[9px] font-bold px-1 rounded-full border border-white">
                {reportCount}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-1 tracking-tight">오염지도</span>
        </button>

        {/* 2. List / Feed Tab */}
        <button
          type="button"
          onClick={() => setActiveTab('list')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all flex-1 min-w-0 ${
            activeTab === 'list'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <ListFilter className={`w-5 h-5 ${activeTab === 'list' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[11px] mt-1 tracking-tight">제보피드</span>
        </button>

        {/* 3. Center Elevated FAB: Report Button */}
        <div className="flex-1 flex flex-col items-center justify-center -mt-5">
          <button
            type="button"
            id="mobile-fab-report-btn"
            onClick={onOpenReportForm}
            aria-label="새 오염 신고하기"
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-lg shadow-emerald-600/40 hover:scale-105 active:scale-95 transition-all border-3 border-white ring-2 ring-emerald-500/20"
          >
            <Plus className="w-6 h-6 stroke-[2.8]" />
          </button>
          <span className="text-[10px] font-bold text-emerald-700 mt-0.5">신고하기</span>
        </div>

        {/* 4. Stats Tab */}
        <button
          type="button"
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all flex-1 min-w-0 ${
            activeTab === 'stats'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <BarChart3 className={`w-5 h-5 ${activeTab === 'stats' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[11px] mt-1 tracking-tight">조치현황</span>
        </button>

        {/* 5. My Reports Tab */}
        <button
          type="button"
          onClick={() => setActiveTab('my')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all flex-1 min-w-0 ${
            activeTab === 'my'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="relative">
            <UserCheck className={`w-5 h-5 ${activeTab === 'my' ? 'stroke-[2.5]' : ''}`} />
            {myReportCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-emerald-600 text-white text-[9px] font-bold px-1 rounded-full border border-white">
                {myReportCount}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-1 tracking-tight">내제보</span>
        </button>
      </div>

      {/* iOS Home Indicator Bar */}
      <div className="w-32 h-1 bg-slate-300 rounded-full mx-auto mt-2" />
    </div>
  );
};
