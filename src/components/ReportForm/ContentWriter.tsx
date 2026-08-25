import React from 'react';
import { 
  FileText, 
  UserCheck, 
  Sparkles, 
  AlertCircle, 
  Phone, 
  User, 
  Lock, 
  FileEdit,
  Eraser
} from 'lucide-react';

interface ContentWriterProps {
  title: string;
  content: string;
  isAnonymous: boolean;
  authorName: string;
  authorContact: string;
  onTitleChange: (title: string) => void;
  onContentChange: (content: string) => void;
  onAnonymousChange: (isAnonymous: boolean) => void;
  onAuthorNameChange: (name: string) => void;
  onAuthorContactChange: (contact: string) => void;
  titleError?: string;
  contentError?: string;
}

export const ContentWriter: React.FC<ContentWriterProps> = ({
  title,
  content,
  isAnonymous,
  authorName,
  authorContact,
  onTitleChange,
  onContentChange,
  onAnonymousChange,
  onAuthorNameChange,
  onAuthorContactChange,
  titleError,
  contentError
}) => {
  const applyTemplate = () => {
    const template = `[발견 일시] 금일 산책/이동 중 발견\n[오염 상황] 쓰레기 및 오염 물질이 방치되어 악취와 미관 저해가 발생하고 있습니다.\n[위험 요인] 비가 올 경우 하천 유입 및 토양 침투, 주변 보행자 안전사고 위험이 있습니다.\n[요청 사항] 신속한 수거 및 현장 실사 조치를 요청드립니다.`;
    onContentChange(template);
    if (!title) {
      onTitleChange('주변 환경 오염 및 쓰레기 방치 현장 신속 조치 요청');
    }
  };

  const clearContent = () => {
    onTitleChange('');
    onContentChange('');
  };

  return (
    <div className="space-y-3.5 text-xs" id="content-writer-section">
      {/* Title */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label htmlFor="report-title-input" className="block text-xs font-bold text-slate-800 flex items-center gap-1">
            <FileEdit className="w-3.5 h-3.5 text-emerald-600" />
            <span>신고 제목</span>
            <span className="text-rose-500">*</span>
          </label>
          <span className="text-[10px] text-slate-400 font-mono">
            {title.length}/60
          </span>
        </div>
        <div className="relative">
          <input
            id="report-title-input"
            type="text"
            maxLength={60}
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="오염 상황 요약 (예: 하천변 폐플라스틱 대량 투기 및 방치)"
            className={`w-full px-3 py-2 text-xs bg-white border rounded-xl shadow-2xs focus:outline-none focus:ring-2 transition-all ${
              titleError
                ? 'border-rose-300 focus:ring-rose-400 bg-rose-50/20'
                : 'border-slate-300 focus:ring-emerald-500 focus:border-emerald-500'
            }`}
          />
        </div>
        {titleError && (
          <p className="mt-1 text-[11px] text-rose-600 font-bold flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {titleError}
          </p>
        )}
      </div>

      {/* Content Textarea */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label htmlFor="report-content-textarea" className="block text-xs font-bold text-slate-800 flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            <span>상세 내용 작성</span>
            <span className="text-rose-500">*</span>
          </label>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              id="apply-template-btn"
              onClick={applyTemplate}
              title="예시 템플릿 자동 채우기"
              className="inline-flex items-center gap-1 text-[10px] text-emerald-800 font-bold bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-lg border border-emerald-200 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-emerald-600" />
              <span>템플릿</span>
            </button>
            {content && (
              <button
                type="button"
                onClick={clearContent}
                title="내용 비우기"
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
              >
                <Eraser className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        <textarea
          id="report-content-textarea"
          rows={4}
          maxLength={500}
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder="오염 물질 종류, 발생 범위, 악취 여부, 하천 유입 등 현장 상황을 자유롭게 설명해주세요."
          className={`w-full p-3 text-xs bg-white border rounded-xl shadow-2xs focus:outline-none focus:ring-2 resize-none transition-all ${
            contentError
              ? 'border-rose-300 focus:ring-rose-400 bg-rose-50/20'
              : 'border-slate-300 focus:ring-emerald-500 focus:border-emerald-500'
          }`}
        />
        <div className="flex justify-between items-center text-[10px] text-slate-400 mt-0.5">
          <span>{contentError ? <span className="text-rose-600 font-bold flex items-center gap-1"><AlertCircle className="w-3 h-3"/>{contentError}</span> : '10자 이상 작성'}</span>
          <span className="font-mono">{content.length}/500</span>
        </div>
      </div>

      {/* Author & Privacy Settings */}
      <div className="pt-2 border-t border-slate-200">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-slate-600" />
              <div>
                <h5 className="font-bold text-slate-800 text-[11px]">익명 제보</h5>
                <p className="text-[10px] text-slate-400">
                  {isAnonymous ? '개인정보 없이 등록됩니다' : '처리 결과를 알림받습니다'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAnonymousChange(!isAnonymous)}
              className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors ${
                isAnonymous ? 'bg-emerald-600 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <div className="bg-white w-4 h-4 rounded-full shadow-xs" />
            </button>
          </div>

          {!isAnonymous && (
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200 animate-in fade-in">
              <div>
                <label className="text-[10px] text-slate-500 flex items-center gap-1 mb-0.5">
                  <User className="w-3 h-3" /> 성함
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => onAuthorNameChange(e.target.value)}
                  placeholder="홍길동"
                  className="w-full px-2.5 py-1 text-[11px] bg-white border border-slate-300 rounded-lg text-slate-800"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 flex items-center gap-1 mb-0.5">
                  <Phone className="w-3 h-3" /> 연락처
                </label>
                <input
                  type="text"
                  value={authorContact}
                  onChange={(e) => onAuthorContactChange(e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full px-2.5 py-1 text-[11px] bg-white border border-slate-300 rounded-lg text-slate-800"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
