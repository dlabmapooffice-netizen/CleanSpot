import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

export const MobileStatusBar: React.FC = () => {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-11 px-6 flex items-center justify-between text-xs font-semibold select-none z-30 shrink-0 text-slate-800 bg-white/90 backdrop-blur-md border-b border-slate-100/60">
      {/* Time */}
      <span className="font-mono text-[13px] tracking-tight font-bold text-slate-900">
        {currentTime || '09:41'}
      </span>

      {/* Dynamic Island / Camera Cutout Pill */}
      <div className="w-24 h-4 bg-slate-900 rounded-full flex items-center justify-center gap-1 px-2 shadow-inner">
        <div className="w-2 h-2 rounded-full bg-slate-800" />
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" title="환경지킴이 GPS 활성화" />
      </div>

      {/* Status Icons */}
      <div className="flex items-center gap-1.5 text-slate-700">
        <span className="text-[10px] font-bold text-slate-500">5G</span>
        <Signal className="w-3.5 h-3.5" />
        <Wifi className="w-3.5 h-3.5" />
        <div className="flex items-center gap-0.5">
          <Battery className="w-4 h-4 fill-slate-800 text-slate-800" />
        </div>
      </div>
    </div>
  );
};
