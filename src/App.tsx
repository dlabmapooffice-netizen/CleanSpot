import React, { useState, useEffect, useCallback } from 'react';
import { MobileStatusBar } from './components/MobileStatusBar';
import { MobileHeader } from './components/MobileHeader';
import { MobileBottomNav, MobileTabType } from './components/MobileBottomNav';
import { ReportMap } from './components/ReportMap';
import { ReportList } from './components/ReportList';
import { StatsView } from './components/StatsView';
import { ReportFormModal } from './components/ReportForm/ReportFormModal';
import { ReportDetailModal } from './components/ReportDetailModal';
import { SupabaseStatusModal } from './components/SupabaseStatusModal';
import { ReportItem } from './types';
import { INITIAL_REPORTS } from './data/mockReports';
import { fetchReportsFromSupabase } from './lib/supabase';
import { 
  Smartphone, 
  Maximize2, 
  Sparkles, 
  UserCheck, 
  ShieldCheck, 
  Plus, 
  RotateCcw,
  CheckCircle2,
  Info,
  Layers,
  Database,
  Cloud,
  RefreshCw
} from 'lucide-react';

const STORAGE_KEY_REPORTS = 'clean_spot_reports_v2';
const STORAGE_KEY_MY_REPORTS = 'clean_spot_my_report_ids_v2';

export default function App() {
  // Load reports from LocalStorage or initialize with mock data
  const [reports, setReports] = useState<ReportItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_REPORTS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback
    }
    return INITIAL_REPORTS;
  });

  const [isSupabaseOnline, setIsSupabaseOnline] = useState<boolean>(false);
  const [isLoadingFromDb, setIsLoadingFromDb] = useState<boolean>(false);
  const [isSupabaseModalOpen, setIsSupabaseModalOpen] = useState<boolean>(false);

  // Track reports authored by current user
  const [myReportIds, setMyReportIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MY_REPORTS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback
    }
    return ['rep-001'];
  });

  // Tab State: 'map' | 'list' | 'stats' | 'my'
  const [activeTab, setActiveTab] = useState<MobileTabType>('map');

  // Device Frame View Mode: 'frame-9-16' | 'frameless-9-16' | 'fullscreen'
  const [viewMode, setViewMode] = useState<'frame-9-16' | 'frameless-9-16' | 'fullscreen'>('frame-9-16');

  // Modals
  const [isReportFormOpen, setIsReportFormOpen] = useState(false);
  const [selectedReportForDetail, setSelectedReportForDetail] = useState<ReportItem | null>(null);

  // Supabase Sync Function
  const loadReportsFromSupabase = useCallback(async () => {
    setIsLoadingFromDb(true);
    const result = await fetchReportsFromSupabase();
    if (result.isOnline && result.data.length > 0) {
      setReports(result.data);
      setIsSupabaseOnline(true);
    } else if (result.isOnline) {
      setIsSupabaseOnline(true);
    } else {
      setIsSupabaseOnline(false);
    }
    setIsLoadingFromDb(false);
  }, []);

  // Initial Load from Supabase
  useEffect(() => {
    loadReportsFromSupabase();
  }, [loadReportsFromSupabase]);

  // Save to LocalStorage as cache
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(reports));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [reports]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MY_REPORTS, JSON.stringify(myReportIds));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [myReportIds]);

  // Handle New Report Submission
  const handleReportSubmitSuccess = (newReport: ReportItem) => {
    setReports((prev) => [newReport, ...prev]);
    setMyReportIds((prev) => [newReport.id, ...prev]);
  };

  const myReports = reports.filter((r) => myReportIds.includes(r.id));

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center relative font-sans select-none overflow-x-hidden">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.25),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Desktop Controls Toolbar */}
      <header className="w-full max-w-4xl py-3 px-4 flex flex-wrap items-center justify-between gap-3 text-xs z-30 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-extrabold tracking-tight text-white flex items-center gap-1.5">
            클린스팟 9:16 모바일 뷰
          </span>
          <span className="hidden sm:inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full text-[10px] font-bold">
            9:16 비율
          </span>

          {/* Supabase Connection Status Badge */}
          <button
            type="button"
            onClick={() => setIsSupabaseModalOpen(true)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
              isSupabaseOnline
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <Database className="w-3 h-3 text-emerald-400" />
            <span>Supabase 연동</span>
            {isLoadingFromDb ? (
              <RefreshCw className="w-2.5 h-2.5 animate-spin text-emerald-300" />
            ) : (
              <span className={`w-1.5 h-1.5 rounded-full ${isSupabaseOnline ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            )}
          </button>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 bg-slate-800/90 backdrop-blur-md p-1 rounded-2xl border border-slate-700/80 shadow-md">
          <button
            type="button"
            onClick={() => setViewMode('frame-9-16')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
              viewMode === 'frame-9-16'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>9:16 스마트폰</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('frameless-9-16')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
              viewMode === 'frameless-9-16'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>베젤리스</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('fullscreen')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
              viewMode === 'fullscreen'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>전체화면</span>
          </button>
        </div>
      </header>

      {/* 9:16 Mobile Device Container */}
      <main className="flex-1 w-full flex items-center justify-center p-0 sm:p-4 z-20">
        <div
          className={`relative bg-white text-slate-900 transition-all duration-300 flex flex-col overflow-hidden ${
            viewMode === 'frame-9-16'
              ? 'w-full max-w-[412px] h-[100dvh] sm:h-[840px] sm:max-h-[calc(100vh-80px)] sm:rounded-[46px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7),0_0_0_12px_#1e293b,0_0_0_14px_#334155] border-4 border-slate-950'
              : viewMode === 'frameless-9-16'
              ? 'w-full max-w-[412px] h-[100dvh] sm:h-[840px] sm:max-h-[calc(100vh-80px)] sm:rounded-3xl shadow-2xl border border-slate-700'
              : 'w-full max-w-4xl h-[100dvh] sm:h-[88vh] sm:rounded-3xl shadow-2xl border border-slate-700'
          }`}
          id="mobile-phone-viewport"
        >
          {/* Mobile Top Status Bar (Clock, 5G, Wi-Fi, Battery, Dynamic Island) */}
          <MobileStatusBar />

          {/* Mobile App Header (Brand, 128 Hotline, Quick Report) */}
          <MobileHeader
            reportCount={reports.length}
            onOpenReportForm={() => setIsReportFormOpen(true)}
          />

          {/* Main Scrollable View Area */}
          <div className="flex-1 overflow-y-auto bg-slate-50 relative flex flex-col">
            
            {/* TAB 1: 오염 지도 (Map View) */}
            {activeTab === 'map' && (
              <div className="flex-1 flex flex-col p-2 h-full min-h-[480px]">
                <ReportMap
                  reports={reports}
                  onSelectReport={(report) => setSelectedReportForDetail(report)}
                  onOpenReportForm={() => setIsReportFormOpen(true)}
                />
              </div>
            )}

            {/* TAB 2: 제보 피드 (Feed / List View) */}
            {activeTab === 'list' && (
              <div className="flex-1 p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-slate-900">
                    시민 제보 실시간 피드
                  </h3>
                  <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    총 {reports.length}건
                  </span>
                </div>

                <ReportList
                  reports={reports}
                  onSelectReport={(report) => setSelectedReportForDetail(report)}
                  onOpenReportForm={() => setIsReportFormOpen(true)}
                />
              </div>
            )}

            {/* TAB 3: 조치 현황 (Stats View) */}
            {activeTab === 'stats' && (
              <div className="flex-1 p-3">
                <StatsView
                  reports={reports}
                  onOpenReportForm={() => setIsReportFormOpen(true)}
                />
              </div>
            )}

            {/* TAB 4: 내 제보 내역 (My Reports) */}
            {activeTab === 'my' && (
              <div className="flex-1 p-3 space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-emerald-600" />
                      내 신고 내역 ({myReports.length}건)
                    </h3>
                    <p className="text-[10px] text-slate-500">
                      이 스마트폰에서 직접 접수한 오염 현장입니다.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsReportFormOpen(true)}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-xl shadow-xs transition-all flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>새 신고</span>
                  </button>
                </div>

                {myReports.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-2.5 my-4">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-800">아직 접수한 제보가 없습니다</h4>
                    <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                      주변에 방치된 쓰레기나 수질 오염을 발견하셨다면 사진과 위치를 첨부하여 제보해보세요!
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsReportFormOpen(true)}
                      className="mt-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all"
                    >
                      지금 오염 신고하기
                    </button>
                  </div>
                ) : (
                  <ReportList
                    reports={myReports}
                    onSelectReport={(report) => setSelectedReportForDetail(report)}
                    onlyMyReports={true}
                    onOpenReportForm={() => setIsReportFormOpen(true)}
                  />
                )}
              </div>
            )}
          </div>

          {/* Bottom Mobile Tab Bar */}
          <MobileBottomNav
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenReportForm={() => setIsReportFormOpen(true)}
            reportCount={reports.length}
            myReportCount={myReports.length}
          />
        </div>
      </main>

      {/* Modals & Dialogs */}
      <ReportFormModal
        isOpen={isReportFormOpen}
        onClose={() => setIsReportFormOpen(false)}
        onSubmitSuccess={handleReportSubmitSuccess}
      />

      <ReportDetailModal
        report={selectedReportForDetail}
        onClose={() => setSelectedReportForDetail(null)}
      />

      <SupabaseStatusModal
        isOpen={isSupabaseModalOpen}
        onClose={() => setIsSupabaseModalOpen(false)}
        isOnline={isSupabaseOnline}
        onRefresh={loadReportsFromSupabase}
      />
    </div>
  );
}
