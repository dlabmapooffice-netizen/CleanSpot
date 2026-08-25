import React from 'react';
import { 
  Trash2, 
  Droplets, 
  Wind, 
  FlaskConical, 
  Volume2, 
  Trees, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle 
} from 'lucide-react';
import { PollutionCategoryType, SeverityLevel } from '../../types';
import { POLLUTION_CATEGORIES, SEVERITY_LEVELS } from '../../data/categories';

interface CategorySelectorProps {
  category: PollutionCategoryType;
  severity: SeverityLevel;
  onCategoryChange: (cat: PollutionCategoryType) => void;
  onSeverityChange: (sev: SeverityLevel) => void;
}

const ICON_MAP = {
  Trash2,
  Droplets,
  Wind,
  FlaskConical,
  Volume2,
  Trees
};

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  category,
  severity,
  onCategoryChange,
  onSeverityChange
}) => {
  return (
    <div className="space-y-4 text-xs" id="category-selector-section">
      {/* 1. Pollution Category Types */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div>
            <label className="block text-xs font-bold text-slate-900">
              오염 유형 선택 <span className="text-rose-500">*</span>
            </label>
            <p className="text-[10px] text-slate-500">
              발견하신 환경 오염 분류를 선택해주세요.
            </p>
          </div>
          <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
            {POLLUTION_CATEGORIES[category].shortTitle}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(POLLUTION_CATEGORIES) as PollutionCategoryType[]).map((catKey) => {
            const cat = POLLUTION_CATEGORIES[catKey];
            const isSelected = category === catKey;
            const IconComponent = ICON_MAP[cat.iconName as keyof typeof ICON_MAP] || Trash2;

            return (
              <button
                key={catKey}
                type="button"
                id={`category-btn-${catKey}`}
                onClick={() => onCategoryChange(catKey)}
                className={`flex flex-col text-left p-2.5 rounded-2xl border-2 transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/60 shadow-xs ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  )}
                </div>

                <h4 className="text-[11px] font-bold text-slate-900 leading-tight">
                  {cat.title}
                </h4>
                <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">
                  {cat.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Pollution Severity / Scale Level */}
      <div className="pt-2 border-t border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <div>
            <label className="block text-xs font-bold text-slate-900">
              심각도 및 쓰레기 규모 <span className="text-rose-500">*</span>
            </label>
            <p className="text-[10px] text-slate-500">
              오염 피해 및 조치의 긴급성을 선택해주세요.
            </p>
          </div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${SEVERITY_LEVELS[severity].badgeColor}`}>
            {SEVERITY_LEVELS[severity].label}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(SEVERITY_LEVELS) as SeverityLevel[]).map((sevKey) => {
            const sev = SEVERITY_LEVELS[sevKey];
            const isSelected = severity === sevKey;

            return (
              <button
                key={sevKey}
                type="button"
                id={`severity-btn-${sevKey}`}
                onClick={() => onSeverityChange(sevKey)}
                className={`p-2.5 rounded-xl border-2 text-left transition-all relative ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold ${sev.colorClass}`}>
                    {sev.label}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-2 leading-tight">
                  {sev.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
