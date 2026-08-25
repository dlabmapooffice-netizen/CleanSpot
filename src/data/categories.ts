import { CategoryMeta, SeverityMeta, PollutionCategoryType, SeverityLevel } from '../types';

export const POLLUTION_CATEGORIES: Record<PollutionCategoryType, CategoryMeta> = {
  waste_dump: {
    id: 'waste_dump',
    title: '쓰레기 무단투기 & 방치',
    shortTitle: '쓰레기 방치',
    description: '생활쓰레기 투기, 스티로폼/비닐 산적, 대형 폐기물 불법 투기',
    iconName: 'Trash2',
    badgeBg: 'bg-amber-100 dark:bg-amber-900/40',
    badgeText: 'text-amber-800 dark:text-amber-300',
    markerColor: '#f59e0b',
    exampleKeywords: ['스티로폼 산더미', '음식물 혼합 투기', '건설폐자재 무단방치', '담배꽁초 및 플라스틱']
  },
  water_pollution: {
    id: 'water_pollution',
    title: '수질 오염 & 폐수 방류',
    shortTitle: '수질/폐수 오염',
    description: '하천 탁도 이상, 유류 기름띠 유출, 거품 발생, 물고기 집단 폐사',
    iconName: 'Droplets',
    badgeBg: 'bg-blue-100 dark:bg-blue-900/40',
    badgeText: 'text-blue-800 dark:text-blue-300',
    markerColor: '#3b82f6',
    exampleKeywords: ['기름 유출 띠', '하천 비정상 거품', '탁한 폐수 방류', '수생태계 위험']
  },
  air_pollution: {
    id: 'air_pollution',
    title: '대기 오염 & 불법 소각',
    shortTitle: '대기/매연/소각',
    description: '농업 부산물/쓰레기 불법 소각, 공장 매연 및 분진 유출',
    iconName: 'Wind',
    badgeBg: 'bg-slate-200 dark:bg-slate-800',
    badgeText: 'text-slate-800 dark:text-slate-200',
    markerColor: '#64748b',
    exampleKeywords: ['검은 매연 배출', '폐플라스틱 불법소각', '분진 날림', '자극성 연기']
  },
  soil_chemical: {
    id: 'soil_chemical',
    title: '토양 오염 & 화학물질',
    shortTitle: '토양/유해물질',
    description: '폐유/화학약품 토양 침투, 농약 빈병 방치, 유독물질 누출',
    iconName: 'FlaskConical',
    badgeBg: 'bg-purple-100 dark:bg-purple-900/40',
    badgeText: 'text-purple-800 dark:text-purple-300',
    markerColor: '#8b5cf6',
    exampleKeywords: ['기름 유류 누출', '폐화학약품 투기', '폐건전지/형광등 대량방치', '토양 변색']
  },
  odor_noise: {
    id: 'odor_noise',
    title: '악취 & 소음 공해',
    shortTitle: '악취/소음 공해',
    description: '축산 분뇨 악취, 폐수정화조 냄새, 야간 공사장 기준 초과 소음',
    iconName: 'Volume2',
    badgeBg: 'bg-orange-100 dark:bg-orange-900/40',
    badgeText: 'text-orange-800 dark:text-orange-300',
    markerColor: '#f97316',
    exampleKeywords: ['참기 힘든 분뇨 악취', '심야 불법 공사소음', '공장 유독가스 냄새', '생활권 소음피해']
  },
  eco_damage: {
    id: 'eco_damage',
    title: '생태계 파괴 & 불법 훼손',
    shortTitle: '생태계 훼손',
    description: '보호구역 내 불법 벌채, 야생동식물 서식지 훼손, 불법 시설물 설치',
    iconName: 'Trees',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-900/40',
    badgeText: 'text-emerald-800 dark:text-emerald-300',
    markerColor: '#10b981',
    exampleKeywords: ['산림 무단 벌채', '보호수 훼손', '하천변 불법 점유시설', '야생동물 포획도구']
  }
};

export const SEVERITY_LEVELS: Record<SeverityLevel, SeverityMeta> = {
  low: {
    level: 'low',
    label: '주의 (경미)',
    subLabel: '소규모 / 초기 단계',
    description: '단순 쓰레기 방치나 가벼운 오염으로 정기 청소 및 계도로 조치 가능',
    colorClass: 'text-emerald-700',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-300 focus:ring-emerald-400',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  },
  medium: {
    level: 'medium',
    label: '보통 (심각)',
    subLabel: '다량 방치 / 악취 동반',
    description: '상당량의 쓰레기가 방치되거나 악취/오염이 지속되어 즉각적인 수거 필요',
    colorClass: 'text-amber-700',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-300 focus:ring-amber-400',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
  },
  high: {
    level: 'high',
    label: '심각 (중대)',
    subLabel: '하천 유입 / 토양 침투 위험',
    description: '폐수 배출, 다량 폐기물, 유독 냄새 등 2차 환경 오염 확산 우려가 큰 상태',
    colorClass: 'text-orange-700',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-300 focus:ring-orange-400',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200'
  },
  critical: {
    level: 'critical',
    label: '매우 심각 (긴급)',
    subLabel: '유해물질 누출 / 즉시 행정명령 요망',
    description: '화학물질 유출, 대규모 화재/소각, 집단 폐사 등 주민 안전 및 생태계 비상 상황',
    colorClass: 'text-rose-700',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-400 focus:ring-rose-500',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200'
  }
};

export const QUICK_TAG_SUGGESTIONS = [
  '#쓰레기산적',
  '#심한악취발생',
  '#하천기름유출',
  '#불법야간투기',
  '#어린이통학로주변',
  '#배수로막힘위험',
  '#수거시급',
  '#주민건강위협',
  '#반복투기구역',
  '#야생생물피해우려'
];
