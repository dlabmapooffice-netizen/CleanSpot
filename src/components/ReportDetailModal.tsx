import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Share2, 
  Check, 
  Calendar,
  User,
  PhoneCall,
  Flame,
  Info,
  Maximize2,
  FileText
} from 'lucide-react';
import { ReportItem } from '../types';
import { POLLUTION_CATEGORIES, SEVERITY_LEVELS } from '../data/categories';
import { formatKoreanDate } from '../utils/geo';

interface ReportDetailModalProps {
  report: ReportItem | null;
  onClose: () => void;
}

export const ReportDetailModal: React.FC<ReportDetailModalProps> = ({
  report,
  onClose
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!report) return null;

  const categoryMeta = POLLUTION_CATEGORIES[report.category] || POLLUTION_CATEGORIES.waste_dump;
  const severityMeta = SEVERITY_LEVELS[report.severity] || SEVERITY_LEVELS.medium;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg max-h-[90vh] sm:max-h-[85vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
        
        {/* Mobile Pull-down Bar */}
        <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mt-2.5 mb-1 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-slate-100 bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-mono font-bold text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded-md">
              {report.reportNumber}
            </span>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
              report.status === 'resolved'
                ? 'bg-emerald-100 text-emerald-800'
                : report.status === 'investigating'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {report.status === 'resolved'
                ? '조치 완료'
                : report.status === 'investigating'
                ? '현장 조사중'
                : '접수 완료'}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleCopyLink}
              title="공유 링크 복사"
              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1 text-xs">
          
          {/* Photo Gallery */}
          <div className="space-y-2">
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-900 flex items-center justify-center shadow-inner">
              <img
                src={report.images[activeImageIdx] || report.images[0]}
                alt={report.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2.5 right-2.5 bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded-full font-mono">
                {activeImageIdx + 1} / {report.images.length}
              </div>
            </div>

            {report.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {report.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeImageIdx === idx ? 'border-emerald-600 scale-105' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img src={img} alt={`사진 ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Metadata */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {categoryMeta.title}
              </span>
              <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${severityMeta.badgeClass}`}>
                <AlertTriangle className="w-3 h-3" />
                위험도: {severityMeta.label}
              </span>
            </div>

            <h2 className="text-base font-black text-slate-900 leading-snug">
              {report.title}
            </h2>

            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {formatKoreanDate(report.createdAt)}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-400" />
                {report.authorName}
              </span>
            </div>
          </div>

          {/* Environmental Diagnosis & Impact Assessment */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-2">
            <h4 className="font-extrabold text-[11px] text-slate-900 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-emerald-600" />
              <span>환경 오염 영향도 및 위험도 진단</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="bg-white p-2 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 block">예상 환경 피해</span>
                <span className="font-bold text-slate-800">{categoryMeta.shortTitle} 확산 및 수생태계 저해</span>
              </div>
              <div className="bg-white p-2 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 block">조치 시급성</span>
                <span className="font-bold text-rose-600">{severityMeta.description.slice(0, 16)}</span>
              </div>
            </div>
          </div>

          {/* Description Body */}
          <div className="bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2 shadow-2xs">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              <span>제보 상세 내용</span>
            </h4>
            <p className="text-slate-700 text-xs leading-relaxed whitespace-pre-wrap">
              {report.content}
            </p>
          </div>

          {/* Location Info */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900 text-xs">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>발생 장소 위치 정보</span>
            </div>
            <p className="text-slate-800 font-semibold text-xs pl-5">
              {report.location.address}
            </p>
            {report.location.detailAddress && (
              <p className="text-slate-600 text-[11px] pl-5 font-normal">
                상세: {report.location.detailAddress}
              </p>
            )}
          </div>

          {/* Administrative Response Status */}
          <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>지자체 행정 조치 현황</span>
              </h4>
              <span className="text-[10px] text-slate-400 font-mono">실시간 동기화</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed bg-white/10 p-2.5 rounded-xl border border-white/10">
              {report.statusComment || '관할 구청 환경지도과에 배정되어 현장 실사 및 수거 일정이 조율 중입니다.'}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-3 border-t border-slate-100 bg-slate-50 flex items-center gap-2">
          <a
            href="tel:128"
            className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>128 긴급 신고 연결</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-bold text-xs transition-colors"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};
