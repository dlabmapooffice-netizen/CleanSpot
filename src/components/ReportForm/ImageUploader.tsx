import React, { useRef, useState } from 'react';
import { Camera, UploadCloud, X, Image as ImageIcon, Sparkles } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  error?: string;
}

const SAMPLE_PRESET_IMAGES = [
  {
    name: '쓰레기 무단투기',
    url: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: '하천 거품/폐수',
    url: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: '검은 매연/불법소각',
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: '화학약품/방치용기',
    url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80'
  }
];

export const ImageUploader: React.FC<ImageUploaderProps> = ({ images, onChange, error }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const remainingSlots = 5 - images.length;
    if (remainingSlots <= 0) {
      alert('사진은 최대 5장까지 등록할 수 있습니다.');
      return;
    }

    const newImages: string[] = [];
    const filesToProcess = Array.from(files).slice(0, remainingSlots);

    let processedCount = 0;
    filesToProcess.forEach(file => {
      // Validate file type
      if (!file.type.startsWith('image/')) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          newImages.push(e.target.result as string);
        }
        processedCount++;
        if (processedCount === filesToProcess.length) {
          onChange([...images, ...newImages]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (indexToRemove: number) => {
    onChange(images.filter((_, idx) => idx !== indexToRemove));
  };

  const addSampleImage = (url: string) => {
    if (images.length >= 5) {
      alert('사진은 최대 5장까지 등록할 수 있습니다.');
      return;
    }
    onChange([...images, url]);
  };

  return (
    <div className="space-y-3" id="image-uploader-section">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-semibold text-slate-800">
          현장 사진 첨부 <span className="text-rose-500">*</span>
          <span className="ml-2 text-xs font-normal text-slate-500">
            (최대 5장 / {images.length}/5)
          </span>
        </label>
        {images.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="text-xs text-rose-600 hover:text-rose-700 underline"
          >
            사진 전체 삭제
          </button>
        )}
      </div>

      {/* Hidden inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handleFiles(e.target.files)}
        accept="image/*"
        multiple
        className="hidden"
        id="file-upload-input"
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={(e) => handleFiles(e.target.files)}
        accept="image/*"
        capture="environment"
        className="hidden"
        id="camera-upload-input"
      />

      {/* Upload Dropzone / Action Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed rounded-2xl p-4 sm:p-6 transition-all text-center ${
          isDragging
            ? 'border-emerald-500 bg-emerald-50/70'
            : error
            ? 'border-rose-300 bg-rose-50/40'
            : 'border-slate-300 bg-slate-50/60 hover:bg-slate-100/60'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          {/* Camera Button */}
          <button
            type="button"
            id="camera-capture-btn"
            onClick={() => cameraInputRef.current?.click()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-sm font-semibold shadow-sm transition-all"
          >
            <Camera className="w-4 h-4" />
            카메라로 즉시 촬영
          </button>

          {/* File Picker Button */}
          <button
            type="button"
            id="gallery-upload-btn"
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-100 active:bg-slate-200 text-slate-700 border border-slate-300 rounded-xl text-sm font-semibold shadow-2xs transition-all"
          >
            <UploadCloud className="w-4 h-4 text-slate-500" />
            갤러리/파일에서 선택
          </button>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          오염된 현장을 선명하게 확인할 수 있는 사진을 드래그하거나 선택해주세요.
        </p>

        {/* Preset Sample helper */}
        <div className="mt-3 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-600">
          <span className="flex items-center gap-1 text-emerald-700 font-medium mr-1">
            <Sparkles className="w-3 h-3" /> 빠른 테스트용 샘플:
          </span>
          {SAMPLE_PRESET_IMAGES.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => addSampleImage(preset.url)}
              className="px-2 py-1 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 rounded-lg text-xs transition-colors"
            >
              + {preset.name}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

      {/* Image Previews */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative group rounded-xl overflow-hidden aspect-square border border-slate-200 shadow-xs bg-slate-100"
            >
              <img
                src={img}
                alt={`오염 현장 사진 ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-md">
                #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => removeImage(idx)}
                aria-label={`사진 ${idx + 1} 삭제`}
                className="absolute top-1.5 right-1.5 p-1 bg-rose-600 text-white rounded-full opacity-90 hover:opacity-100 hover:scale-110 shadow-md transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
