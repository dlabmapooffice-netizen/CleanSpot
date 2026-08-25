import { ReportItem } from '../types';

export const INITIAL_REPORTS: ReportItem[] = [
  {
    id: 'rep-001',
    reportNumber: 'CL-20260819-0102',
    title: '한강 지류 공원 산책로 인근 대량 생활쓰레기 및 스티로폼 방치',
    category: 'waste_dump',
    severity: 'medium',
    content: '주말 이후 산책로 풀숲 뒤편에 스티로폼 박스 10여 개와 배달 음식물 쓰레기 봉투가 뜯겨진 채 방치되어 있습니다. 비가 오면 하천으로 바로 유입될 것 같아 빠른 수거가 필요합니다.',
    tags: ['#쓰레기산적', '#배수로막힘위험', '#수거시급'],
    location: {
      lat: 37.5283,
      lng: 126.9328,
      address: '서울특별시 영등포구 여의동로 330',
      detailAddress: '여의도 한강공원 민속놀이마당 뒤편 수풀 산책로',
      accuracy: 12
    },
    images: [
      'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-08-19T14:20:00Z',
    status: 'investigating',
    statusComment: '구청 청소행정과에 이첩되어 현장 실사단이 출동 중입니다.',
    isAnonymous: false,
    authorName: '시민 김지훈',
    upvotes: 24,
    hasUpvoted: false
  },
  {
    id: 'rep-002',
    reportNumber: 'CL-20260818-0089',
    title: '탄천 하류 수로에 무지개빛 기름띠 및 화학약품 냄새 발생',
    category: 'water_pollution',
    severity: 'high',
    content: '산책 도중 하천 수면에 넓게 무지개색 유류 기름막이 형성되어 있고 강한 석유계 냄새가 진동합니다. 오리들이 기름을 피해 도망치고 있으며 인근 공장 폐수 유출이 의심됩니다.',
    tags: ['#하천기름유출', '#심한악취발생', '#야생생물피해우려'],
    location: {
      lat: 37.4988,
      lng: 127.0652,
      address: '서울특별시 강남구 대치동 60-1',
      detailAddress: '대치교 하단 우수관 배출구 인근',
      accuracy: 8
    },
    images: [
      'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-08-18T09:15:00Z',
    status: 'received',
    statusComment: '환경보전과 수질관리팀에서 시료 채취 일정 조율 중입니다.',
    isAnonymous: true,
    upvotes: 42,
    hasUpvoted: true
  },
  {
    id: 'rep-003',
    reportNumber: 'CL-20260817-0043',
    title: '농로 변 비닐하우스 뒤 폐비닐 및 플라스틱 불법 야간 소각',
    category: 'air_pollution',
    severity: 'medium',
    content: '매일 저녁 8시 이후 검은 연기와 함께 매캐한 유독 가스 냄새가 인근 아파트 단지까지 퍼집니다. 폐비닐과 산업용 포장재를 불법 소각하는 것으로 보입니다.',
    tags: ['#불법야간투기', '#주민건강위협', '#심한악취발생'],
    location: {
      lat: 37.5852,
      lng: 126.9754,
      address: '서울특별시 종로구 평창동 382-1',
      detailAddress: '북한산 둘레길 입구 텃밭 부근',
      accuracy: 15
    },
    images: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-08-17T20:45:00Z',
    status: 'resolved',
    statusComment: '기동단속반 현장 적발 완료 및 불법 소각 시설 철거 및 과태료 부과 처분되었습니다.',
    resolvedAt: '2026-08-18T16:00:00Z',
    resolvedImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    isAnonymous: false,
    authorName: '박은지',
    upvotes: 56,
    hasUpvoted: false
  },
  {
    id: 'rep-004',
    reportNumber: 'CL-20260816-0012',
    title: '도심 공원 놀이터 옆 폐건전지 및 형광등 박스 대량 방치',
    category: 'soil_chemical',
    severity: 'high',
    content: '어린이들이 뛰어노는 놀이터 바로 옆 화단에 깨진 형광등 수십 개와 누액이 발생한 대형 폐배터리 상자가 버려져 있습니다. 아이들이 다치거나 중금속 토양 오염 위험이 심각합니다.',
    tags: ['#어린이통학로주변', '#주민건강위협', '#수거시급'],
    location: {
      lat: 37.5665,
      lng: 126.9780,
      address: '서울특별시 중구 태평로1가 31',
      detailAddress: '시민쉼터 2호 공원 놀이터 벤치 옆 화단',
      accuracy: 5
    },
    images: [
      'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-08-16T11:10:00Z',
    status: 'resolved',
    statusComment: '유해물질 전문 수거팀 긴급 출동으로 전량 안전 수거 및 토양 정화 조치 완료되었습니다.',
    resolvedAt: '2026-08-16T17:30:00Z',
    isAnonymous: true,
    upvotes: 78,
    hasUpvoted: true
  },
  {
    id: 'rep-005',
    reportNumber: 'CL-20260815-0077',
    title: '근린공원 내 맹꽁이 서식지 훼손 및 무단 천막 설치',
    category: 'eco_damage',
    severity: 'low',
    content: '멸종위기 야생생물 2급인 맹꽁이 보존습지 팻말이 있는 습지 주변에 불법 낚시꾼들이 천막을 치고 갈대 군락지를 훼손하고 있습니다.',
    tags: ['#야생생물피해우려', '#반복투기구역'],
    location: {
      lat: 37.5583,
      lng: 126.8928,
      address: '서울특별시 마포구 월드컵로 243-60',
      detailAddress: '평화의공원 난지연못 동측 습지보호구역',
      accuracy: 20
    },
    images: [
      'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-08-15T15:30:00Z',
    status: 'investigating',
    statusComment: '공원관리사업소 계도팀 현장 순찰 강화 및 철거 명령 고지 중입니다.',
    isAnonymous: false,
    authorName: '이동현',
    upvotes: 31,
    hasUpvoted: false
  }
];
