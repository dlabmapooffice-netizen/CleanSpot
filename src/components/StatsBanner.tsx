import React from 'react';
import { ShieldAlert, CheckCircle, Sparkles, MapPin, TrendingUp, AlertTriangle } from 'lucide-react';
import { ReportItem } from '../types';
import { POLLUTION_CATEGORIES } from '../data/categories';

interface StatsBannerProps {
  reports: ReportItem[];
  onOpenReportForm: () => void;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({ reports, onOpenReportForm }) => {
  const totalCount = reports.length;
  const resolvedCount = reports.filter((r) => r.status === 'resolved').length;
  const investigatingCount = reports.filter((r) => r.status === 'investigating').length;
  const totalUpvotes = reports.reduce((acc, r) => acc + r.upvotes, 0);

  // Find most frequent category
  const categoryCounts: Record<string, number> = {};
  reports.forEach((r) => {
    categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
  });

  let topCategoryKey = 'waste_dump';
  let topCount = 0;
  Object.entries(categoryCounts).forEach(([cat, cnt]) => {
    if (cnt > topCount) {
      topCount = cnt;
      topCategoryKey = cat;
    }
  });

  const topCategoryTitle = POLLUTION_CATEGORIES[topCategoryKey as keyof typeof POLLUTION_CATEGORIES]?.shortTitle || '쓰레기 방치';

  return (
    <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden mb-6" id="stats-banner-section">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-8 w-48 h-48 bg-teal-400/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            시민과 함께 만드는 깨끗한 내 고장
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            주변의 쓰레기 방치와 환경 오염, 지금 바로 제보하세요
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            사진 1장과 위치 정보만으로 신속하게 관할 지자체에 접수되고 실시간 처리 경과를 확인할 수 있습니다.
          </p>
        </div>

        {/* CTA button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenReportForm}
            className="w-full sm:w-auto px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black rounded-2xl text-sm shadow-lg shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <ShieldAlert className="w-4 h-4 text-slate-950" />
            <span>오염 상황 지금 신고하기</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-white/10 text-center sm:text-left">
        <div className="bg-white/5 backdrop-blur-xs rounded-2xl p-3.5 border border-white/10">
          <span className="text-slate-400 text-xs font-medium block">누적 접수 제보</span>
          <span className="text-xl sm:text-2xl font-extrabold text-white mt-0.5 block">
            {totalCount} <span className="text-xs font-normal text-slate-400">건</span>
          </span>
        </div>

        <div className="bg-white/5 backdrop-blur-xs rounded-2xl p-3.5 border border-white/10">
          <span className="text-slate-400 text-xs font-medium block">정화 및 조치 완료</span>
          <span className="text-xl sm:text-2xl font-extrabold text-emerald-400 mt-0.5 block">
            {resolvedCount} <span className="text-xs font-normal text-slate-400">건</span>
          </span>
        </div>

        <div className="bg-white/5 backdrop-blur-xs rounded-2xl p-3.5 border border-white/10">
          <span className="text-slate-400 text-xs font-medium block">주요 다발 유형</span>
          <span className="text-sm sm:text-base font-extrabold text-amber-300 mt-1 block truncate">
            {topCategoryTitle}
          </span>
        </div>

        <div className="bg-white/5 backdrop-blur-xs rounded-2xl p-3.5 border border-white/10">
          <span className="text-slate-400 text-xs font-medium block">시민 공감 및 지지</span>
          <span className="text-xl sm:text-2xl font-extrabold text-teal-300 mt-0.5 block">
            {totalUpvotes} <span className="text-xs font-normal text-slate-400">회</span>
          </span>
        </div>
      </div>
    </div>
  );
};
