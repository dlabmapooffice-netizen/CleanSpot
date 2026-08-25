import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  Send, 
  CheckCircle, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  FileCheck2,
  MapPin,
  AlertTriangle,
  Camera,
  Layers,
  FileText,
  CloudUpload,
  Database
} from 'lucide-react';
import { PollutionCategoryType, SeverityLevel, LocationInfo, ReportItem } from '../../types';
import { ImageUploader } from './ImageUploader';
import { LocationPicker } from './LocationPicker';
import { CategorySelector } from './CategorySelector';
import { ContentWriter } from './ContentWriter';
import { generateReportNumber } from '../../utils/geo';
import { POLLUTION_CATEGORIES, SEVERITY_LEVELS } from '../../data/categories';
import { saveReportToSupabase, uploadImageToSupabase } from '../../lib/supabase';

interface ReportFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: (report: ReportItem) => void;
}

export const ReportFormModal: React.FC<ReportFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitSuccess
}) => {
  // Form State
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [images, setImages] = useState<string[]>([]);
  const [location, setLocation] = useState<LocationInfo>({
    lat: 37.5665,
    lng: 126.9780,
    address: '서울특별시 중구 태평로1가 31 (서울시청 광장 일대)'
  });
  const [category, setCategory] = useState<PollutionCategoryType>('waste_dump');
  const [severity, setSeverity] = useState<SeverityLevel>('medium');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [authorName, setAuthorName] = useState('');
  const [authorContact, setAuthorContact] = useState('');

  // Validation Errors
  const [errors, setErrors] = useState<{
    images?: string;
    location?: string;
    title?: string;
    content?: string;
  }>({});

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReport, setSubmittedReport] = useState<ReportItem | null>(null);

  if (!isOpen) return null;

  const validateStep = (step: number) => {
    const newErrors: typeof errors = {};

    if (step === 1) {
      if (images.length === 0) {
        newErrors.images = '최소 1장 이상의 현장 사진을 첨부해주세요.';
      }
    }

    if (step === 2) {
      if (!location.address) {
        newErrors.location = '오염 발생 위치를 지정해주세요.';
      }
    }

    if (step === 4) {
      if (!title.trim()) {
        newErrors.title = '신고 제목을 입력해주세요.';
      } else if (title.trim().length < 4) {
        newErrors.title = '제목을 4자 이상 구체적으로 작성해주세요.';
      }

      if (!content.trim()) {
        newErrors.content = '상세한 오염 상황 내용을 작성해주세요.';
      } else if (content.trim().length < 10) {
        newErrors.content = '상세 내용을 10자 이상 작성해주세요.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const [uploadStatusMsg, setUploadStatusMsg] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    setUploadStatusMsg('사진 및 신고 정보를 Supabase 클라우드에 업로드 중...');

    const reportId = `rep-${Date.now()}`;

    try {
      // 1. Upload Images to Supabase Storage if available
      const uploadedImageUrls: string[] = [];
      for (let i = 0; i < images.length; i++) {
        setUploadStatusMsg(`사진 업로드 중 (${i + 1}/${images.length})...`);
        const uploadedUrl = await uploadImageToSupabase(images[i], reportId);
        uploadedImageUrls.push(uploadedUrl || images[i]);
      }

      setUploadStatusMsg('데이터베이스에 신고 내역을 저장 중...');

      const newReport: ReportItem = {
        id: reportId,
        reportNumber: generateReportNumber(),
        title: title.trim(),
        category,
        severity,
        content: content.trim(),
        tags: [],
        location,
        images: uploadedImageUrls.length > 0 ? uploadedImageUrls : (images.length > 0 ? images : [
          'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80'
        ]),
        createdAt: new Date().toISOString(),
        status: 'received',
        statusComment: '접수 완료: 관할 지자체 환경관리과 및 신속 기동청소반에 통보되었습니다.',
        isAnonymous,
        authorName: isAnonymous ? '익명 시민' : authorName || '제보자',
        authorContact: isAnonymous ? undefined : authorContact,
        upvotes: 0,
        hasUpvoted: false
      };

      // 2. Save report document to Supabase DB
      await saveReportToSupabase(newReport);

      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#059669', '#10b981', '#34d399', '#f59e0b']
        });
      } catch (err) {
        console.log(err);
      }

      setIsSubmitting(false);
      setUploadStatusMsg('');
      setSubmittedReport(newReport);
      onSubmitSuccess(newReport);
    } catch (err) {
      console.error('Error submitting report:', err);
      setIsSubmitting(false);
      setUploadStatusMsg('');
    }
  };

  const resetAndClose = () => {
    setSubmittedReport(null);
    setCurrentStep(1);
    setImages([]);
    setTitle('');
    setContent('');
    setErrors({});
    onClose();
  };

  const STEP_ICONS = [
    { step: 1, label: '사진', icon: Camera },
    { step: 2, label: '위치', icon: MapPin },
    { step: 3, label: '유형', icon: Layers },
    { step: 4, label: '내용', icon: FileText }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200 p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[88vh] animate-in slide-in-from-bottom-5 duration-200">
        
        {/* Mobile Pull-down handle */}
        <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mt-2.5 mb-1 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-slate-100 bg-slate-50/70 shrink-0">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-emerald-700 uppercase bg-emerald-100 px-2 py-0.5 rounded-full">
              {submittedReport ? '접수 완료' : `단계 ${currentStep} / 4`}
            </span>
            <h3 className="text-sm font-extrabold text-slate-900 mt-0.5">
              {submittedReport ? '정상 접수되었습니다' : '환경 오염 간편 신고'}
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            aria-label="닫기"
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
            id="close-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 overflow-y-auto flex-1 text-xs">
          {submittedReport ? (
            /* Success Receipt Screen */
            <div className="space-y-4 text-center py-2" id="submission-success-receipt">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <FileCheck2 className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <h4 className="text-base font-extrabold text-slate-900">
                  환경 오염 제보가 접수되었습니다
                </h4>
                <p className="text-[11px] text-slate-500 max-w-sm mx-auto">
                  실시간 오염 지도에 등록되었으며, 관할 지자체 환경과에 전달되었습니다.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-2.5 shadow-2xs">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-[11px] text-slate-500 font-medium">신고 접수번호</span>
                  <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    {submittedReport.reportNumber}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-400 block text-[10px]">오염 유형</span>
                    <span className="font-semibold text-slate-800">
                      {POLLUTION_CATEGORIES[submittedReport.category].title}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">심각도 등급</span>
                    <span className={`font-semibold ${SEVERITY_LEVELS[submittedReport.severity].colorClass}`}>
                      {SEVERITY_LEVELS[submittedReport.severity].label}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-400 block text-[10px]">발생 장소</span>
                    <span className="font-semibold text-slate-800 truncate block">
                      {submittedReport.location.address}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                  <span>처리 상태</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold text-[10px]">
                    접수 완료 (현장 조사 배정)
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  id="view-on-map-success-btn"
                  onClick={resetAndClose}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md transition-all"
                >
                  지도에서 내 제보 확인하기
                </button>
              </div>
            </div>
          ) : (
            /* Multi-step Form Flow */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Step Progress Tracker with Icons */}
              <div className="flex items-center justify-between relative px-2 mb-2">
                <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
                
                {STEP_ICONS.map((item) => {
                  const isPassed = currentStep > item.step;
                  const isCurrent = currentStep === item.step;
                  const IconComp = item.icon;

                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => {
                        if (item.step < currentStep || validateStep(currentStep)) {
                          setCurrentStep(item.step);
                        }
                      }}
                      className="relative z-10 flex flex-col items-center group cursor-pointer"
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                          isCurrent
                            ? 'bg-emerald-600 text-white ring-3 ring-emerald-100 scale-110'
                            : isPassed
                            ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-500'
                            : 'bg-slate-100 text-slate-400 border border-slate-300'
                        }`}
                      >
                        {isPassed ? '✓' : <IconComp className="w-3.5 h-3.5" />}
                      </div>
                      <span
                        className={`text-[10px] font-semibold mt-0.5 ${
                          isCurrent ? 'text-emerald-700 font-bold' : 'text-slate-500'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Step 1: Image Uploader */}
              {currentStep === 1 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-200">
                  <ImageUploader
                    images={images}
                    onChange={(newImages) => {
                      setImages(newImages);
                      if (newImages.length > 0) {
                        setErrors((prev) => ({ ...prev, images: undefined }));
                      }
                    }}
                    error={errors.images}
                  />
                </div>
              )}

              {/* Step 2: Location Picker */}
              {currentStep === 2 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-200">
                  <LocationPicker
                    location={location}
                    onChange={(loc) => {
                      setLocation(loc);
                      if (loc.address) {
                        setErrors((prev) => ({ ...prev, location: undefined }));
                      }
                    }}
                    error={errors.location}
                  />
                </div>
              )}

              {/* Step 3: Category & Severity Selector */}
              {currentStep === 3 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-200">
                  <CategorySelector
                    category={category}
                    severity={severity}
                    onCategoryChange={setCategory}
                    onSeverityChange={setSeverity}
                  />
                </div>
              )}

              {/* Step 4: Content Writer */}
              {currentStep === 4 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-200">
                  <ContentWriter
                    title={title}
                    content={content}
                    isAnonymous={isAnonymous}
                    authorName={authorName}
                    authorContact={authorContact}
                    onTitleChange={(val) => {
                      setTitle(val);
                      if (val) setErrors((prev) => ({ ...prev, title: undefined }));
                    }}
                    onContentChange={(val) => {
                      setContent(val);
                      if (val) setErrors((prev) => ({ ...prev, content: undefined }));
                    }}
                    onAnonymousChange={setIsAnonymous}
                    onAuthorNameChange={setAuthorName}
                    onAuthorContactChange={setAuthorContact}
                    titleError={errors.title}
                    contentError={errors.content}
                  />
                </div>
              )}

              {/* Status banner when submitting */}
              {isSubmitting && uploadStatusMsg && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2 text-emerald-800 animate-pulse">
                  <CloudUpload className="w-4 h-4 text-emerald-600 animate-bounce" />
                  <span className="text-[11px] font-semibold">{uploadStatusMsg}</span>
                </div>
              )}

              {/* Footer navigation with Icons */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center gap-1 px-3 py-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
                    aria-label="취소"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    id="step-next-btn"
                    onClick={handleNext}
                    className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/20 transition-all ml-auto"
                  >
                    <span>다음</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    id="submit-final-report-btn"
                    disabled={isSubmitting}
                    className="flex items-center gap-1.5 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/25 transition-all disabled:opacity-50 ml-auto"
                  >
                    {isSubmitting ? (
                      '전송 중...'
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>제보 접수</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
