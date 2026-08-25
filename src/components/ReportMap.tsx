import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { 
  Filter, 
  MapPin, 
  Navigation, 
  Layers, 
  Eye, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Droplets,
  Trash2,
  Wind,
  FlaskConical,
  Volume2,
  Trees,
  X,
  ChevronRight,
  ShieldAlert,
  PhoneCall,
  Info,
  Maximize2,
  Sparkles,
  SlidersHorizontal,
  Flame
} from 'lucide-react';
import { ReportItem, PollutionCategoryType, SeverityLevel } from '../types';
import { POLLUTION_CATEGORIES, SEVERITY_LEVELS } from '../data/categories';
import { formatKoreanDate } from '../utils/geo';

interface ReportMapProps {
  reports: ReportItem[];
  onSelectReport: (report: ReportItem) => void;
  onOpenReportForm: () => void;
}

const SEVERITY_COLOR_MAP: Record<SeverityLevel, { color: string; border: string; label: string; badge: string }> = {
  critical: { color: '#dc2626', border: '#991b1b', label: '긴급', badge: 'bg-rose-500 text-white' },
  high: { color: '#f97316', border: '#c2410c', label: '심각', badge: 'bg-orange-500 text-white' },
  medium: { color: '#eab308', border: '#a16207', label: '보통', badge: 'bg-amber-400 text-slate-900' },
  low: { color: '#10b981', border: '#047857', label: '경미', badge: 'bg-emerald-500 text-white' }
};

const CATEGORY_EMOJI: Record<PollutionCategoryType, string> = {
  waste_dump: '🗑️',
  water_pollution: '💧',
  air_pollution: '💨',
  soil_chemical: '🧪',
  odor_noise: '📢',
  eco_damage: '🌲'
};

export const ReportMap: React.FC<ReportMapProps> = ({
  reports,
  onSelectReport,
  onOpenReportForm
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [activeReportInView, setActiveReportInView] = useState<ReportItem | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  // Filtered reports
  const filteredReports = reports.filter((r) => {
    if (selectedSeverity !== 'all' && r.severity !== selectedSeverity) return false;
    if (selectedCategory !== 'all' && r.category !== selectedCategory) return false;
    if (selectedStatus !== 'all' && r.status !== selectedStatus) return false;
    return true;
  });

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Clear leaflet id if already set on DOM node
      if ((mapContainerRef.current as unknown as { _leaflet_id?: number })._leaflet_id) {
        delete (mapContainerRef.current as unknown as { _leaflet_id?: number })._leaflet_id;
      }

      try {
        const map = L.map(mapContainerRef.current, {
          center: [37.545, 126.98],
          zoom: 12,
          zoomControl: false,
          attributionControl: false
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
        }).addTo(map);

        L.control.zoom({ position: 'bottomright' }).addTo(map);

        const markersGroup = L.layerGroup().addTo(map);
        markersLayerRef.current = markersGroup;
        mapInstanceRef.current = map;
      } catch (err) {
        console.warn('Error initializing Leaflet in ReportMap:', err);
      }
    }

    const timer = setTimeout(() => {
      mapInstanceRef.current?.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(timer);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Markers: Colored by Severity (위험도)
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    filteredReports.forEach((report) => {
      const severityConfig = SEVERITY_COLOR_MAP[report.severity] || SEVERITY_COLOR_MAP.medium;
      const markerColor = severityConfig.color;
      const isCritical = report.severity === 'critical';

      // HTML marker styled by severity color with pulse for critical
      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div style="position: relative; display: flex; align-items: center; justify-content: center;">
            ${isCritical ? `
              <div style="
                position: absolute;
                width: 46px;
                height: 46px;
                border-radius: 50%;
                background-color: rgba(220, 38, 38, 0.4);
                animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
                top: -5px;
              "></div>
            ` : ''}
            <div style="
              background-color: ${markerColor};
              width: 36px;
              height: 36px;
              border-radius: 50% 50% 50% 0;
              transform: rotate(-45deg);
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 4px 12px rgba(0,0,0,0.4);
              border: 2.5px solid #ffffff;
              cursor: pointer;
              transition: transform 0.15s ease;
            ">
              <div style="transform: rotate(45deg); color: white; font-weight: bold; font-size: 13px;">
                ${CATEGORY_EMOJI[report.category] || '📍'}
              </div>
            </div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -34]
      });

      const marker = L.marker([report.location.lat, report.location.lng], {
        icon: customIcon,
        title: `${report.title} (${severityConfig.label})`
      });

      marker.on('click', () => {
        setActiveReportInView(report);
        mapInstanceRef.current?.panTo([report.location.lat, report.location.lng]);
      });

      markersLayerRef.current?.addLayer(marker);
    });
  }, [filteredReports]);

  // Center on user position
  const handleCenterUser = () => {
    setIsLocating(true);
    if (navigator.geolocation && mapInstanceRef.current) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsLocating(false);
          mapInstanceRef.current?.setView([pos.coords.latitude, pos.coords.longitude], 15);
        },
        () => {
          setIsLocating(false);
          mapInstanceRef.current?.setView([37.5665, 126.9780], 14);
        },
        { timeout: 5000 }
      );
    } else {
      setIsLocating(false);
    }
  };

  const categoriesList = Object.keys(POLLUTION_CATEGORIES) as PollutionCategoryType[];

  return (
    <div className="relative w-full h-full flex-1 min-h-0 flex flex-col rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner" id="pollution-map-container">
      
      {/* Top Severity Risk Level Filter Bar */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-1.5 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
        
        {/* Severity Chips */}
        <div className="flex items-center gap-1 bg-white/90 backdrop-blur-md p-1 rounded-full border border-slate-200 shadow-md">
          <button
            type="button"
            onClick={() => setSelectedSeverity('all')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
              selectedSeverity === 'all'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            전체 ({reports.length})
          </button>

          {(['critical', 'high', 'medium', 'low'] as SeverityLevel[]).map((sev) => {
            const count = reports.filter((r) => r.severity === sev).length;
            const isSelected = selectedSeverity === sev;
            const config = SEVERITY_COLOR_MAP[sev];

            return (
              <button
                key={sev}
                type="button"
                onClick={() => setSelectedSeverity(sev)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                  isSelected
                    ? `${config.badge} shadow-xs ring-2 ring-white`
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: config.color }} />
                <span>{config.label}</span>
                <span className="text-[9px] opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Filter Toggle Button */}
        <button
          type="button"
          onClick={() => setShowFilterDrawer(!showFilterDrawer)}
          title="카테고리/상태 필터"
          className={`p-2 rounded-full shadow-md backdrop-blur-md border transition-all ${
            showFilterDrawer || selectedCategory !== 'all' || selectedStatus !== 'all'
              ? 'bg-emerald-600 text-white border-emerald-500'
              : 'bg-white/90 text-slate-700 border-slate-200 hover:bg-white'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Expanded Category & Status Filter Drawer */}
      {showFilterDrawer && (
        <div className="absolute top-13 left-2.5 right-2.5 z-25 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-slate-200 shadow-xl space-y-2 animate-in fade-in duration-150 text-xs">
          <div className="flex items-center justify-between pb-1 border-b border-slate-100">
            <span className="font-extrabold text-slate-800 text-[11px]">오염 유형 필터</span>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedStatus('all');
              }}
              className="text-[10px] text-emerald-700 font-bold hover:underline"
            >
              필터 초기화
            </button>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                selectedCategory === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              모든 유형
            </button>
            {categoriesList.map((catKey) => (
              <button
                key={catKey}
                type="button"
                onClick={() => setSelectedCategory(catKey)}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold flex items-center gap-1 ${
                  selectedCategory === catKey
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{CATEGORY_EMOJI[catKey]}</span>
                <span>{POLLUTION_CATEGORIES[catKey].shortTitle}</span>
              </button>
            ))}
          </div>

          {/* Status Chips */}
          <div className="flex items-center gap-1 pt-1 border-t border-slate-100">
            <span className="text-[10px] text-slate-400 shrink-0">상태:</span>
            {[
              { id: 'all', label: '전체' },
              { id: 'received', label: '접수' },
              { id: 'investigating', label: '조사중' },
              { id: 'resolved', label: '완료' }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setSelectedStatus(st.id)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  selectedStatus === st.id ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Leaflet Map */}
      <div ref={mapContainerRef} className="w-full h-full flex-1 z-10" id="main-leaflet-interactive-map" />

      {/* GPS Current Location Float Button */}
      <button
        type="button"
        onClick={handleCenterUser}
        title="내 위치로 지도 이동"
        aria-label="내 GPS 위치"
        className="absolute bottom-20 right-3 z-20 p-3 bg-white hover:bg-slate-50 text-slate-700 rounded-full shadow-lg border border-slate-200 transition-all hover:scale-105 active:scale-95"
      >
        <Navigation className={`w-5 h-5 text-emerald-600 ${isLocating ? 'animate-spin' : ''}`} />
      </button>

      {/* Bottom Floating Pollution Information Card on Pin Tap */}
      {activeReportInView ? (
        <div className="absolute bottom-3 left-2.5 right-2.5 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200 shadow-2xl animate-in slide-in-from-bottom-3 duration-200 text-xs">
          
          {/* Header with Severity & Status Badges */}
          <div className="flex items-center justify-between gap-1 pb-1.5 border-b border-slate-100">
            <div className="flex items-center gap-1.5 flex-wrap">
              {/* Severity Badge */}
              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                SEVERITY_COLOR_MAP[activeReportInView.severity]?.badge || 'bg-amber-500 text-white'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                위험도: {SEVERITY_LEVELS[activeReportInView.severity]?.label || '보통'}
              </span>

              {/* Status Badge */}
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                activeReportInView.status === 'resolved'
                  ? 'bg-emerald-100 text-emerald-800'
                  : activeReportInView.status === 'investigating'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {activeReportInView.status === 'resolved' ? '조치 완료' : activeReportInView.status === 'investigating' ? '현장 조사중' : '접수 완료'}
              </span>

              <span className="text-[10px] font-mono text-slate-400">
                {activeReportInView.reportNumber}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveReportInView(null)}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
              aria-label="닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Environmental Pollution Information Body */}
          <div className="flex gap-3 mt-2.5">
            <div className="w-18 h-18 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
              <img
                src={activeReportInView.images[0] || 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=300&q=80'}
                alt={activeReportInView.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-bold">
                <span>{CATEGORY_EMOJI[activeReportInView.category]}</span>
                <span>{POLLUTION_CATEGORIES[activeReportInView.category].title}</span>
              </div>

              <h4 className="font-extrabold text-xs text-slate-900 truncate leading-snug">
                {activeReportInView.title}
              </h4>

              <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                {activeReportInView.content}
              </p>
            </div>
          </div>

          {/* Environmental Impact & Location Details */}
          <div className="mt-2.5 pt-2 border-t border-slate-100 bg-slate-50/80 rounded-xl p-2 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate font-semibold text-slate-800">{activeReportInView.location.address}</span>
            </div>
            
            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                {formatKoreanDate(activeReportInView.createdAt)}
              </span>
              <span className="text-rose-600 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                {SEVERITY_LEVELS[activeReportInView.severity]?.description.slice(0, 22)}...
              </span>
            </div>
          </div>

          {/* Action Buttons: Detail Modal & 128 Hotline with Icons */}
          <div className="mt-2.5 flex items-center gap-2">
            <a
              href="tel:128"
              className="flex-1 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl font-bold text-[11px] flex items-center justify-center gap-1 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>128 신문고</span>
            </a>

            <button
              type="button"
              onClick={() => onSelectReport(activeReportInView)}
              className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-[11px] flex items-center justify-center gap-1 shadow-xs transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>상세 진단</span>
            </button>
          </div>
        </div>
      ) : (
        /* Map Legend & Hint */
        <div className="absolute bottom-3 left-3 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-200 shadow-md text-[11px] text-slate-700 flex items-center gap-2">
          <div className="flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-rose-600" />
            <span className="text-[10px]">긴급</span>
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="text-[10px]">심각</span>
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-[10px]">보통</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px]">경미</span>
          </div>
          <span className="text-slate-300">|</span>
          <span className="text-[10px] text-slate-500">핀 터치 시 환경 정보 표시</span>
        </div>
      )}
    </div>
  );
};
