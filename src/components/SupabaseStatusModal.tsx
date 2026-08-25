import React, { useState } from 'react';
import { Database, Copy, Check, ExternalLink, HelpCircle, RefreshCw, X } from 'lucide-react';
import { seedInitialReportsIfEmpty } from '../lib/supabase';

interface SupabaseStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  isOnline: boolean;
  onRefresh: () => void;
}

export const SupabaseStatusModal: React.FC<SupabaseStatusModalProps> = ({
  isOpen,
  onClose,
  isOnline,
  onRefresh
}) => {
  const [copied, setCopied] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedSuccess, setSeedSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const sqlSchemaCode = `-- 1. Clean Spot Reports Table
CREATE TABLE IF NOT EXISTS public.clean_spot_reports (
  id TEXT PRIMARY KEY,
  report_number TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'medium',
  content TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  address TEXT NOT NULL,
  detail_address TEXT,
  accuracy DOUBLE PRECISION,
  images TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'received',
  status_comment TEXT,
  resolved_at TIMESTAMPTZ,
  resolved_image TEXT,
  author_name TEXT,
  author_contact TEXT,
  is_anonymous BOOLEAN DEFAULT true,
  upvotes INT DEFAULT 0
);

-- 2. RLS Policies (Read & Write)
ALTER TABLE public.clean_spot_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access"
ON public.clean_spot_reports FOR SELECT
TO anon, authenticated USING (true);

CREATE POLICY "Allow public insert access"
ON public.clean_spot_reports FOR INSERT
TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Allow public update access"
ON public.clean_spot_reports FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

-- 3. Storage Bucket for Photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('clean-spot-photos', 'clean-spot-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Access for photos"
ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'clean-spot-photos');

CREATE POLICY "Public Upload for photos"
ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'clean-spot-photos');`;

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(sqlSchemaCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.warn('Copy failed', e);
    }
  };

  const handleSeedData = async () => {
    setIsSeeding(true);
    setSeedSuccess(null);
    try {
      await seedInitialReportsIfEmpty();
      setSeedSuccess('기본 데이터가 Supabase에 성공적으로 초기화되었습니다.');
      onRefresh();
    } catch (e: any) {
      setSeedSuccess('초기화 요청 완료 (테이블 상태 확인)');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl ${isOnline ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                Supabase & Vercel 연동 센터
              </h3>
              <p className="text-[11px] text-slate-400">
                실시간 DB 및 Storage 상태 관리
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs text-slate-300">
          {/* Connection Status Box */}
          <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">Supabase 연결 상태:</span>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1.5 ${
                isOnline ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
              }`}>
                <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-blue-400'}`} />
                {isOnline ? '클라우드 DB 동기화 활성' : '로컬 & Supabase 연결 대기'}
              </span>
            </div>

            <div className="space-y-1 text-[11px] text-slate-400 pt-1 border-t border-slate-700/60 font-mono">
              <p><span className="text-slate-500">URL:</span> https://kaeuijlofxposozmqrke.supabase.co</p>
              <p><span className="text-slate-500">Bucket:</span> clean-spot-photos</p>
            </div>
          </div>

          {/* Guide for Supabase SQL Editor */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-200 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-emerald-400" />
                Supabase 테이블 생성 SQL
              </span>
              <button
                type="button"
                onClick={copySql}
                className="flex items-center gap-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'SQL 복사 완료!' : 'SQL 스크립트 복사'}</span>
              </button>
            </div>
            
            <p className="text-[11px] text-slate-400">
              Supabase 대시보드 &gt; <strong>SQL Editor</strong>에서 아래 쿼리를 실행하시면 <code>clean_spot_reports</code> 테이블과 <code>clean-spot-photos</code> 사진 저장소가 생성됩니다.
            </p>

            <pre className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[10px] text-slate-300 overflow-x-auto max-h-36 font-mono leading-relaxed select-all">
              {sqlSchemaCode}
            </pre>
          </div>

          {/* Vercel Deployment Tips */}
          <div className="p-3 bg-emerald-950/40 border border-emerald-800/40 rounded-2xl space-y-1 text-[11px]">
            <span className="font-bold text-emerald-300 block">▲ Vercel 배포 안내</span>
            <p className="text-emerald-200/80">
              Vercel에 배포 시 <code>Settings &gt; Environment Variables</code>에 다음 환경변수를 등록해주세요:
            </p>
            <ul className="list-disc list-inside text-[10px] text-emerald-300/90 font-mono space-y-0.5 mt-1">
              <li>VITE_SUPABASE_URL</li>
              <li>VITE_SUPABASE_ANON_KEY</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={handleSeedData}
              disabled={isSeeding}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-xl font-bold transition-all text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSeeding ? 'animate-spin' : ''}`} />
              <span>{isSeeding ? '초기화 중...' : '기본 데이터 채우기 (Seed)'}</span>
            </button>

            <button
              type="button"
              onClick={onRefresh}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-all text-xs shadow-md shadow-emerald-600/30"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>DB 동기화 새로고침</span>
            </button>
          </div>

          {seedSuccess && (
            <p className="text-center text-[11px] text-emerald-400 font-semibold">{seedSuccess}</p>
          )}
        </div>
      </div>
    </div>
  );
};
