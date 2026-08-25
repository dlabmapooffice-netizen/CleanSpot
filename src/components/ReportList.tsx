import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Clock, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2, 
  Droplets, 
  Trash2, 
  Wind, 
  FlaskConical, 
  Volume2, 
  Trees, 
  X,
  SlidersHorizontal,
  Flame,
  ArrowUpDown,
  FileText,
  Plus
} from 'lucide-react';
import { ReportItem, PollutionCategoryType, SeverityLevel } from '../types';
import { POLLUTION_CATEGORIES, SEVERITY_LEVELS } from '../data/categories';
import { formatKoreanDate } from '../utils/geo';

interface ReportListProps {
  reports: ReportItem[];
  onSelectReport: (report: ReportItem) => void;
  onlyMyReports?: boolean;
  onOpenReportForm: () => void;
}

const SEVERITY_BADGE_STYLE: Record<SeverityLevel, string> = {
  critical: 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20',
  high: 'bg-orange-50 text-orange-700 border-orange-200 ring-orange-500/20',
  medium: 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-500/20',
  low: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20'
};

const CATEGORY_ICONS: Record<PollutionCategoryType, any> = {
  waste_dump: Trash2,
  water_pollution: Droplets,
  air_pollution: Wind,
  soil_chemical: FlaskConical,
  odor_noise: Volume2,
  eco_damage: Trees
};

export const ReportList: React.FC<ReportListProps> = ({
  reports,
  onSelectReport,
  onlyMyReports = false,
  onOpenReportForm
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'severity'>('latest');

  // Filter and Sort (Like/Upvotes removed)
  const filteredReports = reports.filter((report) => {
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchTitle = report.title.toLowerCase().includes(q);
      const matchContent = report.content.toLowerCase().includes(q);
      const matchAddress = report.location.address.toLowerCase().includes(q);
      if (!matchTitle && !matchContent && !matchAddress) return false;
    }

    if (selectedCategory !== 'all' && report.category !== selectedCategory) {
      return false;
    }

    if (selectedSeverity !== 'all' && report.severity !== selectedSeverity) {
      return false;
    }

    if (selectedStatus !== 'all' && report.status !== selectedStatus) {
      return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === 'severity') {
      const order = { critical: 4, high: 3, medium: 2, low: 1 };
      return (order[b.severity] || 0) - (order[a.severity] || 0);
    }
    return 0;
  });

  const categoriesList = Object.keys(POLLUTION_CATEGORIES) as PollutionCategoryType[];

  return (
    <div className="space-y-3 pb-6 animate-in fade-in duration-200 text-xs" id="report-list-feed">
      
      {/* Search & Filter Bar with Icons */}
      <div className="space-y-2">
        
        {/* Search Input */}
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="위치, 오염 내용 검색..."
            className="w-full pl-9 pr-8 py-2 bg-white rounded-2xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-2xs"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Horizontal Scroll Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`shrink-0 px-2.5 py-1 rounded-full font-bold transition-all text-[11px] ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            전체 ({reports.length})
          </button>

          {categoriesList.map((catKey) => {
            const isSelected = selectedCategory === catKey;
            const meta = POLLUTION_CATEGORIES[catKey];
            const Icon = CATEGORY_ICONS[catKey];

            return (
              <button
                key={catKey}
                type="button"
                onClick={() => setSelectedCategory(isSelected ? 'all' : catKey)}
                className={`shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all border ${
                  isSelected
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{meta.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Sub Filter: Severity & Sort Controls */}
        <div className="flex items-center justify-between gap-1 pt-0.5">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none no-scrollbar">
            {(['all', 'critical', 'high', 'medium', 'low'] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSelectedSeverity(sev)}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-colors ${
                  selectedSeverity === sev
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {sev === 'all' ? '전체위험도' : sev === 'critical' ? '🔴 긴급' : sev === 'high' ? '🟠 심각' : sev === 'medium' ? '🟡 보통' : '🟢 경미'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setSortBy(sortBy === 'latest' ? 'severity' : 'latest')}
              className="flex items-center gap-1 px-2 py-1 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-700 hover:bg-slate-50 shadow-2xs"
            >
              <ArrowUpDown className="w-3 h-3 text-slate-500" />
              <span>{sortBy === 'latest' ? '최신순' : '위험도순'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reports Feed Count Indicator */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 px-1 pt-1">
        <span>총 <strong>{filteredReports.length}</strong>건 제보</span>
        {onlyMyReports && <span className="text-emerald-700 font-bold">내 등록 제보</span>}
      </div>

      {/* Report Cards Feed */}
      {filteredReports.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 text-center space-y-3 border border-slate-200 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-700 text-sm">해당하는 제보가 없습니다</h4>
            <p className="text-[11px] text-slate-400">
              필터를 변경하거나 새로운 환경오염 현장을 제보해주세요.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenReportForm}
            className="inline-flex items-center gap-1 px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>새 제보 등록</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredReports.map((report) => {
            const categoryMeta = POLLUTION_CATEGORIES[report.category] || POLLUTION_CATEGORIES.waste_dump;
            const severityMeta = SEVERITY_LEVELS[report.severity] || SEVERITY_LEVELS.medium;
            const CategoryIcon = CATEGORY_ICONS[report.category] || Trash2;
            const badgeStyle = SEVERITY_BADGE_STYLE[report.severity];

            return (
              <div
                key={report.id}
                onClick={() => onSelectReport(report)}
                className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all cursor-pointer space-y-2.5 active:scale-[0.99]"
              >
                {/* Header row: Category & Severity & Status */}
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {/* Category */}
                    <span className="inline-flex items-center gap-1 font-bold text-[11px] text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                      <CategoryIcon className="w-3 h-3 text-emerald-600" />
                      <span>{categoryMeta.shortTitle}</span>
                    </span>

                    {/* Severity Badge */}
                    <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${badgeStyle}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      <span>위험도 {severityMeta.label}</span>
                    </span>
                  </div>

                  {/* Status Badge */}
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    report.status === 'resolved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : report.status === 'investigating'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {report.status === 'resolved' ? '조치 완료' : report.status === 'investigating' ? '조사중' : '접수'}
                  </span>
                </div>

                {/* Main Body: Photo + Title + Content */}
                <div className="flex gap-3">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/80">
                    <img
                      src={report.images[0] || 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=300&q=80'}
                      alt={report.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="font-extrabold text-xs text-slate-900 leading-snug line-clamp-1">
                      {report.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                      {report.content}
                    </p>
                  </div>
                </div>

                {/* Footer: Location & Time */}
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                  <div className="flex items-center gap-1 truncate max-w-[70%]">
                    <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span className="truncate">{report.location.address}</span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 font-medium">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{formatKoreanDate(report.createdAt)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
