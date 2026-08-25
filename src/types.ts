export type PollutionCategoryType = 
  | 'waste_dump'      // 생활/건설 쓰레기 무단투기 및 방치
  | 'water_pollution' // 하천/수질 오염 및 폐수 유출
  | 'air_pollution'   // 대기오염, 매연, 불법소각
  | 'soil_chemical'   // 토양오염, 유류 및 유해화학물질
  | 'odor_noise'      // 악취 및 심야 소음 공해
  | 'eco_damage';     // 생태계 파괴, 불법 벌채/훼손

export type SeverityLevel = 'low' | 'medium' | 'high' | 'critical';

export type ReportStatus = 'received' | 'investigating' | 'resolved';

export interface LocationInfo {
  lat: number;
  lng: number;
  address: string;
  detailAddress?: string;
  accuracy?: number; // meters
}

export interface ReportItem {
  id: string;
  reportNumber: string;
  title: string;
  category: PollutionCategoryType;
  severity: SeverityLevel;
  content: string;
  tags: string[];
  location: LocationInfo;
  images: string[];
  createdAt: string;
  status: ReportStatus;
  statusComment?: string;
  resolvedAt?: string;
  resolvedImage?: string;
  authorName?: string;
  authorContact?: string;
  isAnonymous: boolean;
  upvotes: number;
  hasUpvoted?: boolean;
}

export interface CategoryMeta {
  id: PollutionCategoryType;
  title: string;
  shortTitle: string;
  description: string;
  iconName: string;
  badgeBg: string;
  badgeText: string;
  markerColor: string;
  exampleKeywords: string[];
}

export interface SeverityMeta {
  level: SeverityLevel;
  label: string;
  subLabel: string;
  description: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  badgeColor: string;
}
