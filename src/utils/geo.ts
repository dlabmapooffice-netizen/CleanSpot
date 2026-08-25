/**
 * Enhanced Korean Geocoding & Local POI Database
 */

export interface PresetLocation {
  name: string;
  category: string;
  lat: number;
  lng: number;
  address: string;
}

export const KOREAN_LOCATION_DATABASE: PresetLocation[] = [
  // Seoul Major Hotspots & Districts
  { name: '여의도 한강공원', category: '수변공원', lat: 37.5283, lng: 126.9328, address: '서울특별시 영등포구 여의동로 330' },
  { name: '반포 한강공원', category: '수변공원', lat: 37.5103, lng: 126.9961, address: '서울특별시 서초구 신반포로11길 40' },
  { name: '뚝섬 한강공원', category: '수변공원', lat: 37.5298, lng: 127.0699, address: '서울특별시 광진구 강변북로 139' },
  { name: '난지 한강공원', category: '수변공원', lat: 37.5663, lng: 126.8783, address: '서울특별시 마포구 한강난지로 162' },
  { name: '잠실 한강공원', category: '수변공원', lat: 37.5178, lng: 127.0862, address: '서울특별시 송파구 한가람로 65' },
  { name: '탄천 합수부', category: '하천', lat: 37.4988, lng: 127.0652, address: '서울특별시 강남구 대치동 60-1' },
  { name: '양재천 수변공원', category: '하천', lat: 37.4828, lng: 127.0425, address: '서울특별시 강남구 개포동 12' },
  { name: '청계천 광장', category: '도심하천', lat: 37.5694, lng: 126.9782, address: '서울특별시 종로구 서린동 14-1' },
  { name: '중랑천 생태공원', category: '하천', lat: 37.5750, lng: 127.0700, address: '서울특별시 동대문구 장안동' },
  { name: '안양천 합류부', category: '하천', lat: 37.5400, lng: 126.8850, address: '서울특별시 영등포구 문래동' },
  { name: '월드컵공원', category: '생태공원', lat: 37.5583, lng: 126.8928, address: '서울특별시 마포구 월드컵로 243-60' },
  { name: '서울시청 광장', category: '도심', lat: 37.5665, lng: 126.9780, address: '서울특별시 중구 태평로1가 31' },
  { name: '강남역 사거리', category: '도심', lat: 37.4979, lng: 127.0276, address: '서울특별시 강남구 강남대로 396' },
  { name: '홍대입구역', category: '도심', lat: 37.5572, lng: 126.9236, address: '서울특별시 마포구 양화로 160' },
  { name: '서울역 광장', category: '교통', lat: 37.5547, lng: 126.9706, address: '서울특별시 용산구 한강대로 405' },
  { name: '북한산 국립공원 입구', category: '산림', lat: 37.6608, lng: 126.9934, address: '서울특별시 강북구 우이동' },
  { name: '관악산 호수공원', category: '산림', lat: 37.4650, lng: 126.9500, address: '서울특별시 관악구 신림동' },
  { name: '남산 야외식물원', category: '산림', lat: 37.5450, lng: 126.9950, address: '서울특별시 용산구 이태원동' },
  { name: '송파 올림픽공원', category: '공원', lat: 37.5206, lng: 127.1214, address: '서울특별시 송파구 올림픽로 424' },
  { name: '성수 서울숲', category: '생태공원', lat: 37.5443, lng: 127.0374, address: '서울특별시 성동구 뚝섬로 273' },

  // Seoul 25 District Centers
  { name: '강남구', category: '자치구', lat: 37.5172, lng: 127.0473, address: '서울특별시 강남구 학동로 426' },
  { name: '서초구', category: '자치구', lat: 37.4837, lng: 127.0324, address: '서울특별시 서초구 남부순환로 2584' },
  { name: '송파구', category: '자치구', lat: 37.5145, lng: 127.1060, address: '서울특별시 송파구 올림픽로 326' },
  { name: '마포구', category: '자치구', lat: 37.5662, lng: 126.9016, address: '서울특별시 마포구 월드컵로 212' },
  { name: '영등포구', category: '자치구', lat: 37.5263, lng: 126.8962, address: '서울특별시 영등포구 당산로 123' },
  { name: '용산구', category: '자치구', lat: 37.5326, lng: 126.9900, address: '서울특별시 용산구 녹사평대로 150' },
  { name: '성동구', category: '자치구', lat: 37.5633, lng: 127.0371, address: '서울특별시 성동구 고산자로 270' },
  { name: '종로구', category: '자치구', lat: 37.5730, lng: 126.9794, address: '서울특별시 종로구 삼봉로 43' },
  { name: '중구', category: '자치구', lat: 37.5642, lng: 126.9975, address: '서울특별시 중구 창경궁로 17' },
  { name: '강동구', category: '자치구', lat: 37.5301, lng: 127.1238, address: '서울특별시 강동구 성내로 25' },
  { name: '광진구', category: '자치구', lat: 37.5385, lng: 127.0823, address: '서울특별시 광진구 자양로 117' },
  { name: '동작구', category: '자치구', lat: 37.5124, lng: 126.9393, address: '서울특별시 동작구 장승배기로 161' },
  { name: '관악구', category: '자치구', lat: 37.4784, lng: 126.9516, address: '서울특별시 관악구 관악로 145' },
  { name: '서대문구', category: '자치구', lat: 37.5791, lng: 126.9368, address: '서울특별시 서대문구 연희로 248' },
  { name: '은평구', category: '자치구', lat: 37.6027, lng: 126.9291, address: '서울특별시 은평구 은평로 195' },
  { name: '노원구', category: '자치구', lat: 37.6542, lng: 127.0568, address: '서울특별시 노원구 노해로 437' },
  { name: '양천구', category: '자치구', lat: 37.5170, lng: 126.8665, address: '서울특별시 양천구 목동동로 105' },
  { name: '구로구', category: '자치구', lat: 37.4954, lng: 126.8874, address: '서울특별시 구로구 가마산로 245' },
  { name: '금천구', category: '자치구', lat: 37.4568, lng: 126.8954, address: '서울특별시 금천구 시흥대로73길 70' },
  { name: '강서구', category: '자치구', lat: 37.5509, lng: 126.8495, address: '서울특별시 강서구 화곡로 302' },

  // Gyeonggi & Major Nationwide Cities
  { name: '수원시청', category: '경기', lat: 37.2636, lng: 127.0286, address: '경기도 수원시 팔달구 효원로 241' },
  { name: '성남시청 (분당/판교)', category: '경기', lat: 37.4200, lng: 127.1265, address: '경기도 성남시 중원구 성남대로 997' },
  { name: '인천광역시청', category: '인천', lat: 37.4563, lng: 126.7052, address: '인천광역시 남동구 정각로 29' },
  { name: '고양시청 (일산)', category: '경기', lat: 37.6584, lng: 126.8320, address: '경기도 고양시 덕양구 고양시청로 10' },
  { name: '용인시청', category: '경기', lat: 37.2411, lng: 127.1776, address: '경기도 용인시 처인구 중부대로 1199' },
  { name: '부산 해운대', category: '부산', lat: 35.1587, lng: 129.1603, address: '부산광역시 해운대구 해운대해변로 264' },
  { name: '대구 동성로', category: '대구', lat: 35.8698, lng: 128.5960, address: '대구광역시 중구 동성로2가' },
  { name: '대전 유등천', category: '대전', lat: 36.3504, lng: 127.3845, address: '대전광역시 서구 둔산동' },
  { name: '광주천', category: '광주', lat: 35.1595, lng: 126.8526, address: '광주광역시 서구 치평동' },
  { name: '세종시 호수공원', category: '세종', lat: 36.4984, lng: 127.2680, address: '세종특별자치시 연기면 다솜로 216' }
];

/**
 * Search Korean locations by query using local fast matching + multi-API fallback
 */
export async function searchKoreanLocation(query: string): Promise<{ lat: number; lng: number; address: string }[]> {
  const cleanQ = query.trim().toLowerCase();
  if (!cleanQ) return [];

  // 1. Check local comprehensive database for immediate exact & partial matches
  const localMatches = KOREAN_LOCATION_DATABASE.filter((item) => {
    return (
      item.name.toLowerCase().includes(cleanQ) ||
      item.address.toLowerCase().includes(cleanQ) ||
      item.category.toLowerCase().includes(cleanQ)
    );
  }).map((item) => ({
    lat: item.lat,
    lng: item.lng,
    address: `${item.address} (${item.name})`
  }));

  if (localMatches.length > 0) {
    return localMatches.slice(0, 5);
  }

  // 2. Try OpenStreetMap Nominatim with retry
  try {
    const encoded = encodeURIComponent(query);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encoded}&countrycodes=kr&accept-language=ko&limit=4`,
      { headers: { 'Accept-Language': 'ko' } }
    );
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data.map((item: any) => ({
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
          address: item.display_name.split(',').slice(0, 3).join(' ').trim() || query
        }));
      }
    }
  } catch (err) {
    console.warn('OSM search error', err);
  }

  // 3. Fallback to Photon geocoder
  try {
    const encoded = encodeURIComponent(query);
    const res = await fetch(`https://photon.komoot.io/api/?q=${encoded}&limit=3&lat=37.5665&lon=126.9780`);
    if (res.ok) {
      const data = await res.json();
      if (data.features && data.features.length > 0) {
        return data.features.map((feat: any) => {
          const coords = feat.geometry.coordinates;
          const props = feat.properties;
          const name = props.name || props.street || query;
          const city = props.city || props.state || '';
          return {
            lat: coords[1],
            lng: coords[0],
            address: `${city} ${name}`.trim()
          };
        });
      }
    }
  } catch (err) {
    console.warn('Photon search error', err);
  }

  // 4. Default fallback: Approximate location in central Seoul
  return [
    {
      lat: 37.5665,
      lng: 126.9780,
      address: `서울특별시 '${query}' 인근 지역`
    }
  ];
}

/**
 * Reverse geocoding helper using OpenStreetMap Nominatim with graceful fallback
 */
export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  // Check if near any of our preset hotspots (< 300m)
  for (const item of KOREAN_LOCATION_DATABASE) {
    const dLat = Math.abs(item.lat - lat);
    const dLng = Math.abs(item.lng - lng);
    if (dLat < 0.003 && dLng < 0.003) {
      return item.address;
    }
  }

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=ko`,
      {
        headers: {
          'Accept-Language': 'ko'
        }
      }
    );

    if (response.ok) {
      const data = await response.json();
      if (data.display_name) {
        const address = data.address;
        if (address) {
          const parts = [
            address.province || address.city || address.state,
            address.borough || address.suburb || address.district || address.county,
            address.quarter || address.neighbourhood || address.village || address.road,
            address.house_number ? `${address.house_number}번지` : ''
          ].filter(Boolean);

          if (parts.length > 0) {
            return parts.join(' ');
          }
        }
        return data.display_name.split(',').slice(0, 3).join(' ').trim();
      }
    }
  } catch {
    // Fallback
  }

  // Approximate address based on latitude/longitude in Korea
  if (lat >= 37.4 && lat <= 37.7 && lng >= 126.8 && lng <= 127.2) {
    return `서울특별시 위치 (위도 ${lat.toFixed(4)}, 경도 ${lng.toFixed(4)})`;
  }
  return `대한민국 관내 위치 (위도 ${lat.toFixed(4)}, 경도 ${lng.toFixed(4)})`;
}

/**
 * Format date string to Korean locale friendly string
 */
export function formatKoreanDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) {
      const diffMins = Math.max(1, Math.floor(diffMs / (1000 * 60)));
      return `${diffMins}분 전`;
    }
    if (diffHours < 24) {
      return `${diffHours}시간 전`;
    }
    if (diffDays < 7) {
      return `${diffDays}일 전`;
    }

    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}월 ${day}일`;
  } catch {
    return '최근';
  }
}

/**
 * Generate unique pollution report number (e.g. REP-202608-8472)
 */
export function generateReportNumber(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `REP-${year}${month}-${rand}`;
}
