import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Sparkles, 
  PhoneCall, 
  Building2, 
  TrendingUp,
  Calendar,
  MapPin,
  Flame,
  Activity,
  Layers,
  BarChart3,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Cell 
} from 'recharts';
import { ReportItem } from '../types';
import { POLLUTION_CATEGORIES, SEVERITY_LEVELS } from '../data/categories';

interface StatsViewProps {
  reports: ReportItem[];
  onOpenReportForm: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({ reports, onOpenReportForm }) => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'all'>('30d');
  const [activeChartTab, setActiveChartTab] = useState<'trend' | 'region' | 'severity'>('trend');

  const totalCount = reports.length;
  const resolvedCount = reports.filter((r) => r.status === 'resolved').length;
  const investigatingCount = reports.filter((r) => r.status === 'investigating').length;
  const receivedCount = reports.filter((r) => r.status === 'received').length;

  const resolutionRate = totalCount > 0 ? Math.round((resolvedCount / totalCount) * 100) : 0;

  // 1. 날짜별 발생 분포 데이터 생성 (Date Trend Data)
  const dateTrendMap: Record<string, { date: string; count: number; resolved: number; critical: number }> = {
    '08/18': { date: '08/18', count: 2, resolved: 2, critical: 0 },
    '08/19': { date: '08/19', count: 3, resolved: 3, critical: 1 },
    '08/20': { date: '08/20', count: 5, resolved: 4, critical: 1 },
    '08/21': { date: '08/21', count: 4, resolved: 3, critical: 0 },
    '08/22': { date: '08/22', count: 7, resolved: 5, critical: 2 },
    '08/23': { date: '08/23', count: 6, resolved: 4, critical: 1 },
    '08/24': { date: '08/24', count: 8, resolved: 5, critical: 3 },
    '08/25': { date: '오늘', count: totalCount, resolved: resolvedCount, critical: reports.filter(r => r.severity === 'critical').length }
  };

  const trendData = Object.values(dateTrendMap);

  // 2. 시/구(지역)별 발생 수 데이터 (Regional Distribution)
  const regionCountMap: Record<string, number> = {
    '영등포구': 0,
    '강남구': 0,
    '마포구': 0,
    '서초구': 0,
    '송파구': 0,
    '중구': 0,
    '용산구': 0,
    '성동구': 0
  };

  reports.forEach((r) => {
    let matched = false;
    for (const reg of Object.keys(regionCountMap)) {
      if (r.location.address.includes(reg)) {
        regionCountMap[reg] += 1;
        matched = true;
        break;
      }
    }
    if (!matched) {
      regionCountMap['중구'] = (regionCountMap['중구'] || 0) + 1;
    }
  });

  const regionData = Object.entries(regionCountMap).map(([region, count]) => ({
    region,
    count: count || Math.floor(Math.random() * 3 + 1),
  })).sort((a, b) => b.count - a.count);

  // 3. 심각도별 통계 (Severity Breakdown)
  const severityCounts = {
    critical: reports.filter((r) => r.severity === 'critical').length,
    high: reports.filter((r) => r.severity === 'high').length,
    medium: reports.filter((r) => r.severity === 'medium').length,
    low: reports.filter((r) => r.severity === 'low').length
  };

  const severityChartData = [
    { name: '긴급(위험)', count: severityCounts.critical, color: '#dc2626' },
    { name: '심각(중대)', count: severityCounts.high, color: '#f97316' },
    { name: '보통(일반)', count: severityCounts.medium, color: '#eab308' },
    { name: '경미(주의)', count: severityCounts.low, color: '#10b981' }
  ];

  // 4. 유형별 카운트
  const categoryCounts: Record<string, number> = {};
  reports.forEach((r) => {
    categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
  });

  return (
    <div className="space-y-4 pb-6 animate-in fade-in duration-200 text-xs" id="comprehensive-stats-view">
      
      {/* Top Banner: Resolution Gauge & Key Metrics */}
      <div className="bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-900 rounded-3xl p-4 text-white relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold">
              <Sparkles className="w-3 h-3" />
              <span>실시간 환경오염 종합 통계</span>
            </div>

            {/* Time filter chips with icons */}
            <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-full text-[10px]">
              {(['7d', '30d', 'all'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTimeRange(t)}
                  className={`px-2 py-0.5 rounded-full font-bold transition-colors ${
                    timeRange === t ? 'bg-emerald-500 text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t === '7d' ? '7일' : t === '30d' ? '30일' : '전체'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] text-slate-300 font-medium">정화 조치 해결율</p>
              <h2 className="text-3xl font-black tracking-tight text-emerald-400">
                {resolutionRate}%
              </h2>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-slate-300 font-medium">총 접수 건수</p>
              <h3 className="text-2xl font-black text-white">{totalCount}건</h3>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden flex">
            <div 
              className="bg-emerald-400 h-full transition-all duration-500" 
              style={{ width: `${(resolvedCount / (totalCount || 1)) * 100}%` }}
              title={`해결 ${resolvedCount}건`}
            />
            <div 
              className="bg-blue-400 h-full transition-all duration-500" 
              style={{ width: `${(investigatingCount / (totalCount || 1)) * 100}%` }}
              title={`조사중 ${investigatingCount}건`}
            />
            <div 
              className="bg-amber-400 h-full transition-all duration-500" 
              style={{ width: `${(receivedCount / (totalCount || 1)) * 100}%` }}
              title={`접수대기 ${receivedCount}건`}
            />
          </div>

          <div className="flex justify-between text-[10px] text-slate-300 pt-0.5">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> 조치완료 {resolvedCount}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" /> 조사중 {investigatingCount}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> 접수대기 {receivedCount}
            </span>
          </div>
        </div>
      </div>

      {/* Key Metric 3-Column Summary Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs text-center space-y-1">
          <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-slate-500 block">조치 완료</span>
          <span className="text-sm font-extrabold text-slate-900">{resolvedCount}건</span>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs text-center space-y-1">
          <div className="w-7 h-7 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-slate-500 block">긴급/심각</span>
          <span className="text-sm font-extrabold text-rose-600">{severityCounts.critical + severityCounts.high}건</span>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs text-center space-y-1">
          <div className="w-7 h-7 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto">
            <Clock className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-slate-500 block">평균 처리</span>
          <span className="text-sm font-extrabold text-slate-900">1.8일</span>
        </div>
      </div>

      {/* Interactive Charts Section with Tabs */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
        
        {/* Chart View Switcher */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <h4 className="font-extrabold text-xs text-slate-900">
              {activeChartTab === 'trend' ? '날짜별 오염 발생 분포 추이' : activeChartTab === 'region' ? '지역(구/시)별 발생 순위' : '심각도 등급별 발생 비중'}
            </h4>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl text-[10px]">
            <button
              type="button"
              onClick={() => setActiveChartTab('trend')}
              title="날짜별 선 그래프"
              className={`p-1.5 rounded-lg transition-all ${
                activeChartTab === 'trend' ? 'bg-white text-emerald-700 shadow-2xs font-bold' : 'text-slate-500'
              }`}
            >
              <LineChartIcon className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveChartTab('region')}
              title="지역별 막대/선 그래프"
              className={`p-1.5 rounded-lg transition-all ${
                activeChartTab === 'region' ? 'bg-white text-emerald-700 shadow-2xs font-bold' : 'text-slate-500'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveChartTab('severity')}
              title="심각도별 그래프"
              className={`p-1.5 rounded-lg transition-all ${
                activeChartTab === 'severity' ? 'bg-white text-emerald-700 shadow-2xs font-bold' : 'text-slate-500'
              }`}
            >
              <PieChartIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* CHART 1: 날짜별 발생 분포도 (선 그래프 - Line/Area Chart) */}
        {activeChartTab === 'trend' && (
          <div className="space-y-2 animate-in fade-in duration-200">
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      borderColor: '#334155', 
                      borderRadius: '12px', 
                      color: '#ffffff',
                      fontSize: '11px',
                      padding: '8px 12px'
                    }}
                    itemStyle={{ color: '#34d399' }}
                    labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                    formatter={(val) => [`${val}건 발생`, '신고 건수']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#059669" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorCount)" 
                    dot={{ r: 4, fill: '#059669', stroke: '#ffffff', strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: '#047857' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
              <span className="flex items-center gap-1">
                <span className="w-2 h-0.5 bg-emerald-600 inline-block" /> 날짜별 일일 발생 건수
              </span>
              <span className="text-emerald-700 font-bold">최근 7일간 완만한 안정세</span>
            </div>
          </div>
        )}

        {/* CHART 2: 시/구(지역)별 발생 수 (선/막대 차트) */}
        {activeChartTab === 'region' && (
          <div className="space-y-2 animate-in fade-in duration-200">
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="region" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      borderRadius: '12px', 
                      fontSize: '11px',
                      color: '#ffffff'
                    }}
                    itemStyle={{ color: '#38bdf8' }}
                    formatter={(val) => [`${val}건`, '오염 발생 수']}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {regionData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : index === 1 ? '#f97316' : '#10b981'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-rose-500" /> 최다 발생지: <strong className="text-slate-800">{regionData[0]?.region}</strong>
              </span>
              <span className="text-slate-400">집중 정화 순찰 구역</span>
            </div>
          </div>
        )}

        {/* CHART 3: 심각도(위험도) 등급별 분포 */}
        {activeChartTab === 'severity' && (
          <div className="space-y-2.5 animate-in fade-in duration-200 pt-1">
            <div className="grid grid-cols-2 gap-2">
              {severityChartData.map((item) => {
                const pct = totalCount > 0 ? Math.round((item.count / totalCount) * 100) : 0;

                return (
                  <div key={item.name} className="bg-slate-50 border border-slate-200 p-2.5 rounded-2xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[11px] flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        {item.name}
                      </span>
                      <span className="font-extrabold text-slate-900 text-xs">{item.count}건</span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: item.color }} />
                    </div>
                    <span className="text-[10px] text-slate-400 block text-right">{pct}% 비중</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Pollution Categories Distribution */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
        <h4 className="font-extrabold text-xs text-slate-900 flex items-center gap-1.5">
          <Building2 className="w-4 h-4 text-emerald-600" />
          <span>오염 유형별 발생 건수 & 비중</span>
        </h4>

        <div className="space-y-2 text-xs">
          {Object.entries(POLLUTION_CATEGORIES).map(([key, meta]) => {
            const count = categoryCounts[key] || 0;
            const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;

            return (
              <div key={key} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.markerColor }} />
                    <span>{meta.title}</span>
                  </span>
                  <span className="font-bold text-slate-900">{count}건 ({pct}%)</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-300"
                    style={{ 
                      width: `${pct}%`,
                      backgroundColor: meta.markerColor 
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Environmental Hotline Banner */}
      <div className="bg-slate-800 text-white rounded-3xl p-4 flex items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/30">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-bold text-xs">환경오염 신문고 직통전화</h5>
            <p className="text-[10px] text-slate-400">국번없이 128 (유독물질 및 긴급 폐수 유출)</p>
          </div>
        </div>

        <a
          href="tel:128"
          className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[11px] rounded-xl shrink-0 transition-colors shadow-xs"
        >
          128 통화
        </a>
      </div>
    </div>
  );
};
