import React, { useEffect, useRef, useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Search, 
  AlertCircle, 
  RefreshCw, 
  Sparkles,
  Check,
  Compass,
  ArrowRight
} from 'lucide-react';
import L from 'leaflet';
import { LocationInfo } from '../../types';
import { reverseGeocode, searchKoreanLocation, KOREAN_LOCATION_DATABASE } from '../../utils/geo';

interface LocationPickerProps {
  location: LocationInfo;
  onChange: (loc: LocationInfo) => void;
  error?: string;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({ location, onChange, error }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const [isLocating, setIsLocating] = useState(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<{ lat: number; lng: number; address: string }[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Cleanup any existing leaflet instance on this DOM container
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    try {
      // Clear leaflet id if already set on DOM node
      if ((mapContainerRef.current as unknown as { _leaflet_id?: number })._leaflet_id) {
        delete (mapContainerRef.current as unknown as { _leaflet_id?: number })._leaflet_id;
      }

      const map = L.map(mapContainerRef.current, {
        center: [location.lat || 37.5665, location.lng || 126.9780],
        zoom: 15,
        zoomControl: true,
        attributionControl: false
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
      }).addTo(map);

      // Custom icon for selected location
      const pinIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div style="background-color: #059669; width: 34px; height: 34px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.35); border: 2.5px solid white;">
            <div style="transform: rotate(45deg); color: white; font-weight: bold; font-size: 14px;">📍</div>
          </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 34]
      });

      const marker = L.marker([location.lat, location.lng], {
        draggable: true,
        icon: pinIcon
      }).addTo(map);

      markerRef.current = marker;

      // Handle marker drag
      marker.on('dragend', async () => {
        const position = marker.getLatLng();
        const lat = Number(position.lat.toFixed(5));
        const lng = Number(position.lng.toFixed(5));
        const address = await reverseGeocode(lat, lng);

        onChange({
          ...location,
          lat,
          lng,
          address
        });
      });

      // Handle map click
      map.on('click', async (e: L.LeafletMouseEvent) => {
        const lat = Number(e.latlng.lat.toFixed(5));
        const lng = Number(e.latlng.lng.toFixed(5));
        marker.setLatLng([lat, lng]);

        const address = await reverseGeocode(lat, lng);

        onChange({
          ...location,
          lat,
          lng,
          address
        });
      });

      mapInstanceRef.current = map;
    } catch (err) {
      console.warn('Error initializing Leaflet in LocationPicker:', err);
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

  // Update marker position if location props change externally
  useEffect(() => {
    if (markerRef.current && mapInstanceRef.current) {
      const currentLatLng = markerRef.current.getLatLng();
      if (
        Math.abs(currentLatLng.lat - location.lat) > 0.0001 ||
        Math.abs(currentLatLng.lng - location.lng) > 0.0001
      ) {
        markerRef.current.setLatLng([location.lat, location.lng]);
        mapInstanceRef.current.setView([location.lat, location.lng], mapInstanceRef.current.getZoom());
      }
    }
  }, [location.lat, location.lng]);

  // Live Suggestion filter on typing
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }

    const q = searchQuery.toLowerCase().trim();
    const matches = KOREAN_LOCATION_DATABASE.filter(
      (item) => item.name.toLowerCase().includes(q) || item.address.toLowerCase().includes(q)
    ).slice(0, 4).map((item) => ({
      lat: item.lat,
      lng: item.lng,
      address: `${item.address} (${item.name})`
    }));

    if (matches.length > 0) {
      setSearchResults(matches);
      setShowDropdown(true);
    }
  }, [searchQuery]);

  // Handle GPS location click
  const handleGetGPSLocation = () => {
    if (!navigator.geolocation) {
      setGeoMessage('현재 브라우저에서 위치 정보(GPS)를 지원하지 않습니다.');
      return;
    }

    setIsLocating(true);
    setGeoMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        const lat = Number(latitude.toFixed(5));
        const lng = Number(longitude.toFixed(5));
        const address = await reverseGeocode(lat, lng);

        onChange({
          lat,
          lng,
          address,
          detailAddress: location.detailAddress,
          accuracy: Math.round(accuracy)
        });

        if (mapInstanceRef.current && markerRef.current) {
          markerRef.current.setLatLng([lat, lng]);
          mapInstanceRef.current.setView([lat, lng], 16);
        }

        setIsLocating(false);
        setGeoMessage(`현재 위치 설정 완료 (오차범위 ±${Math.round(accuracy)}m)`);
        setTimeout(() => setGeoMessage(null), 3000);
      },
      () => {
        setIsLocating(false);
        setGeoMessage('GPS 수신에 실패했습니다. 아래 추천 위치나 검색을 이용해주세요.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // Search location by query
  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const results = await searchKoreanLocation(searchQuery);
      if (results && results.length > 0) {
        setSearchResults(results);
        setShowDropdown(true);
        // Auto select first result
        selectLocationResult(results[0]);
      } else {
        setGeoMessage('검색 결과가 없습니다. 지도를 직접 터치해주세요.');
      }
    } catch {
      setGeoMessage('검색 처리 중 오류가 발생했습니다.');
    } finally {
      setIsSearching(false);
    }
  };

  const selectLocationResult = (item: { lat: number; lng: number; address: string }) => {
    onChange({
      ...location,
      lat: item.lat,
      lng: item.lng,
      address: item.address
    });

    if (mapInstanceRef.current && markerRef.current) {
      markerRef.current.setLatLng([item.lat, item.lng]);
      mapInstanceRef.current.setView([item.lat, item.lng], 16);
    }

    setGeoMessage(`'${item.address}' 위치로 지정되었습니다.`);
    setShowDropdown(false);
    setTimeout(() => setGeoMessage(null), 3000);
  };

  return (
    <div className="space-y-3 text-xs" id="location-picker-section">
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-emerald-600" />
          <div>
            <label className="block text-xs font-bold text-slate-900 leading-tight">
              오염 발생 위치 <span className="text-rose-500">*</span>
            </label>
            <span className="text-[10px] text-slate-500">
              지도를 터치하거나 핀을 드래그하세요
            </span>
          </div>
        </div>

        {/* GPS Button with Icon */}
        <button
          type="button"
          id="get-current-gps-btn"
          onClick={handleGetGPSLocation}
          disabled={isLocating}
          title="현재 내 위치로 이동"
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-[11px] font-bold shadow-2xs transition-colors disabled:opacity-50"
        >
          {isLocating ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-600" />
          ) : (
            <Navigation className="w-3.5 h-3.5 text-emerald-600" />
          )}
          <span>GPS</span>
        </button>
      </div>

      {/* Address Search Bar with Live Suggestions Dropdown */}
      <div className="relative">
        <form onSubmit={handleSearch} className="flex gap-1.5">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              id="location-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => {
                if (searchResults.length > 0) setShowDropdown(true);
              }}
              placeholder="도로명, 지역, 공원 검색 (예: 여의도, 강남구, 탄천)"
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
            />
          </div>
          <button
            type="submit"
            id="search-location-submit-btn"
            disabled={isSearching}
            aria-label="위치 검색"
            className="px-3 py-1.5 bg-slate-800 text-white rounded-xl text-xs font-bold shrink-0 hover:bg-slate-900 disabled:opacity-50 flex items-center gap-1"
          >
            {isSearching ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
          </button>
        </form>

        {/* Dropdown Suggestions */}
        {showDropdown && searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-2xl shadow-xl z-30 overflow-hidden divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {searchResults.map((res, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => selectLocationResult(res)}
                className="w-full px-3 py-2 text-left hover:bg-emerald-50 flex items-center justify-between text-xs transition-colors group"
              >
                <div className="flex items-center gap-2 truncate">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold text-slate-800 truncate text-[11px]">
                    {res.address}
                  </span>
                </div>
                <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-emerald-600 shrink-0 ml-1" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Quick Location Chips */}
      <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none no-scrollbar">
        <Compass className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        {KOREAN_LOCATION_DATABASE.slice(0, 5).map((hotspot) => (
          <button
            key={hotspot.name}
            type="button"
            onClick={() => selectLocationResult({ lat: hotspot.lat, lng: hotspot.lng, address: hotspot.address })}
            className="shrink-0 px-2 py-0.5 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 rounded-full text-[10px] font-medium transition-all"
          >
            {hotspot.name}
          </button>
        ))}
      </div>

      {/* Interactive Map Container */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-inner h-48 bg-slate-100">
        <div ref={mapContainerRef} className="w-full h-full" id="location-select-map" />
      </div>

      {/* Selected Address Display Card */}
      <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-2.5 space-y-1.5 text-xs">
        <div className="flex items-center gap-1.5 font-bold text-emerald-900 text-[11px]">
          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>지정된 위치</span>
        </div>
        <p className="text-slate-800 font-semibold text-xs leading-snug pl-5 truncate">
          {location.address || '지도에서 위치를 선택해주세요.'}
        </p>

        {/* Optional Detail Address input */}
        <div className="pt-0.5 pl-5">
          <input
            type="text"
            value={location.detailAddress || ''}
            onChange={(e) => onChange({ ...location, detailAddress: e.target.value })}
            placeholder="상세 위치 (예: 공원 3번 화장실 뒤편 수풀)"
            className="w-full px-2.5 py-1 text-[11px] bg-white border border-emerald-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      {geoMessage && (
        <p className="text-[11px] text-emerald-700 font-medium animate-in fade-in flex items-center gap-1">
          <Sparkles className="w-3 h-3 shrink-0" />
          {geoMessage}
        </p>
      )}

      {error && (
        <p className="text-[11px] text-rose-600 font-bold flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </p>
      )}
    </div>
  );
};
