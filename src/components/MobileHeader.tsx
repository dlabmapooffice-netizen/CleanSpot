import React from 'react';
import { ShieldAlert, Bell, PhoneCall, Sparkles } from 'lucide-react';

interface MobileHeaderProps {
  onOpenReportForm: () => void;
  reportCount: number;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  onOpenReportForm,
  reportCount
}) => {
  return (
    <header className="px-4 py-2.5 bg-white/95 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between shrink-0 z-20">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="font-extrabold text-sm text-slate-900 tracking-tight">클린스팟</h1>
            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded-full">
              모바일
            </span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">환경 오염 스마트 제보</p>
        </div>
      </div>

      {/* Quick Action Badges */}
      <div className="flex items-center gap-1.5">
        <a
          href="tel:128"
          className="flex items-center gap-1 px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-full text-[11px] font-bold transition-all active:scale-95 shadow-xs"
          title="국번없이 128 (환경오염신고)"
        >
          <PhoneCall className="w-3 h-3 text-red-600" />
          <span>긴급 128</span>
        </a>

        <button
          type="button"
          onClick={onOpenReportForm}
          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-[11px] font-bold shadow-xs transition-all active:scale-95 flex items-center gap-1"
        >
          <Sparkles className="w-3 h-3" />
          <span>신고</span>
        </button>
      </div>
    </header>
  );
};
