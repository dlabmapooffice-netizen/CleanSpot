-- ==========================================================
-- 클린스팟 (Clean Spot) Supabase Database & Storage DDL
-- Supabase SQL Editor에 복사하여 붙여넣고 실행(Run)하세요.
-- ==========================================================

-- 1. 환경오염 제보 테이블 생성
CREATE TABLE IF NOT EXISTS public.clean_spot_reports (
  id TEXT PRIMARY KEY,
  report_number TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'medium',
  content TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  address TEXT NOT NULL,
  detail_address TEXT,
  accuracy DOUBLE PRECISION,
  images TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'received',
  status_comment TEXT,
  resolved_at TIMESTAMPTZ,
  resolved_image TEXT,
  author_name TEXT,
  author_contact TEXT,
  is_anonymous BOOLEAN DEFAULT true,
  upvotes INT DEFAULT 0
);

-- 2. Row Level Security (RLS) 설정 (모든 사용자 읽기/쓰기 허용 정책)
ALTER TABLE public.clean_spot_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on clean_spot_reports"
ON public.clean_spot_reports FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Allow public insert access on clean_spot_reports"
ON public.clean_spot_reports FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Allow public update access on clean_spot_reports"
ON public.clean_spot_reports FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

-- 3. 사진 저장을 위한 Storage Bucket 생성 및 정책
INSERT INTO storage.buckets (id, name, public)
VALUES ('clean-spot-photos', 'clean-spot-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage 버킷 읽기 허용 정책
CREATE POLICY "Public Access for clean-spot-photos"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'clean-spot-photos');

-- Storage 버킷 업로드 허용 정책
CREATE POLICY "Public Upload for clean-spot-photos"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'clean-spot-photos');

CREATE POLICY "Public Update for clean-spot-photos"
ON storage.objects FOR UPDATE
TO anon, authenticated
USING (bucket_id = 'clean-spot-photos');
