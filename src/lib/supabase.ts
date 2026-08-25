import { createClient } from '@supabase/supabase-js';
import { ReportItem } from '../types';
import { INITIAL_REPORTS } from '../data/mockReports';

// Supabase Connection credentials
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://kaeuijlofxposozmqrke.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_mb8eBC3cbCW0ceI5HrfYQw_BSVD6J9g';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});

// Storage Bucket Name for reports
export const REPORTS_STORAGE_BUCKET = 'clean-spot-photos';

/**
 * Fetch all reports from Supabase, with automatic fallback and sync to initial mock data
 */
export async function fetchReportsFromSupabase(): Promise<{ data: ReportItem[]; isOnline: boolean; error?: string }> {
  try {
    const { data, error } = await supabase
      .from('clean_spot_reports')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('[Supabase] Fetch warning/error:', error.message);
      return { data: [], isOnline: false, error: error.message };
    }

    if (data && data.length > 0) {
      // Map DB row to TypeScript ReportItem model
      const mappedReports: ReportItem[] = data.map((row) => ({
        id: row.id,
        reportNumber: row.report_number || `CL-${row.id.slice(0, 8)}`,
        title: row.title,
        category: row.category,
        severity: row.severity,
        content: row.content,
        tags: row.tags || [],
        location: {
          lat: row.lat ?? 37.5665,
          lng: row.lng ?? 126.9780,
          address: row.address || '위치 미지정',
          detailAddress: row.detail_address,
          accuracy: row.accuracy
        },
        images: Array.isArray(row.images) ? row.images : (row.images ? [row.images] : []),
        createdAt: row.created_at || new Date().toISOString(),
        status: row.status || 'received',
        statusComment: row.status_comment,
        resolvedAt: row.resolved_at,
        resolvedImage: row.resolved_image,
        authorName: row.author_name,
        authorContact: row.author_contact,
        isAnonymous: row.is_anonymous ?? true,
        upvotes: row.upvotes || 0,
        hasUpvoted: false
      }));

      return { data: mappedReports, isOnline: true };
    }

    return { data: [], isOnline: true };
  } catch (err: any) {
    console.error('[Supabase] Exception fetching reports:', err);
    return { data: [], isOnline: false, error: err?.message || 'Network error' };
  }
}

/**
 * Upload an image file or base64 data to Supabase Storage
 */
export async function uploadImageToSupabase(fileOrBase64: File | string, reportId: string): Promise<string> {
  try {
    const filename = `${reportId}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}.jpg`;
    const filePath = `reports/${filename}`;

    let bodyData: Blob | File;
    let contentType = 'image/jpeg';

    if (typeof fileOrBase64 === 'string') {
      if (fileOrBase64.startsWith('data:')) {
        // Parse base64
        const parts = fileOrBase64.split(';base64,');
        const mimeMatch = parts[0].match(/:(.*?)$/);
        contentType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
        const raw = atob(parts[1]);
        const rawLength = raw.length;
        const uInt8Array = new Uint8Array(rawLength);
        for (let i = 0; i < rawLength; ++i) {
          uInt8Array[i] = raw.charCodeAt(i);
        }
        bodyData = new Blob([uInt8Array], { type: contentType });
      } else if (fileOrBase64.startsWith('http')) {
        // Already external web URL, return as-is
        return fileOrBase64;
      } else {
        return fileOrBase64;
      }
    } else {
      bodyData = fileOrBase64;
      contentType = fileOrBase64.type || 'image/jpeg';
    }

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(REPORTS_STORAGE_BUCKET)
      .upload(filePath, bodyData, {
        contentType,
        upsert: true
      });

    if (uploadError) {
      console.warn('[Supabase Storage] Upload fallback:', uploadError.message);
      // Return the base64 or source if storage bucket is not yet created/permitted
      return typeof fileOrBase64 === 'string' ? fileOrBase64 : URL.createObjectURL(fileOrBase64);
    }

    const { data: publicUrlData } = supabase.storage
      .from(REPORTS_STORAGE_BUCKET)
      .getPublicUrl(uploadData.path);

    return publicUrlData.publicUrl;
  } catch (e) {
    console.warn('[Supabase Storage] Error:', e);
    return typeof fileOrBase64 === 'string' ? fileOrBase64 : '';
  }
}

/**
 * Save new Report to Supabase
 */
export async function saveReportToSupabase(report: ReportItem): Promise<{ success: boolean; error?: string }> {
  try {
    const dbPayload = {
      id: report.id,
      report_number: report.reportNumber,
      title: report.title,
      category: report.category,
      severity: report.severity,
      content: report.content,
      tags: report.tags || [],
      lat: report.location.lat,
      lng: report.location.lng,
      address: report.location.address,
      detail_address: report.location.detailAddress || null,
      accuracy: report.location.accuracy || null,
      images: report.images,
      created_at: report.createdAt,
      status: report.status,
      status_comment: report.statusComment || null,
      resolved_at: report.resolvedAt || null,
      resolved_image: report.resolvedImage || null,
      author_name: report.authorName || null,
      author_contact: report.authorContact || null,
      is_anonymous: report.isAnonymous,
      upvotes: report.upvotes || 0
    };

    const { error } = await supabase
      .from('clean_spot_reports')
      .upsert([dbPayload]);

    if (error) {
      console.error('[Supabase DB] Save error:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error('[Supabase DB] Exception on insert:', err);
    return { success: false, error: err?.message };
  }
}

/**
 * Initialize / Seed table with sample reports if Supabase is connected
 */
export async function seedInitialReportsIfEmpty(): Promise<void> {
  try {
    const { count, error } = await supabase
      .from('clean_spot_reports')
      .select('*', { count: 'exact', head: true });

    if (error) return;

    if (count === 0) {
      for (const item of INITIAL_REPORTS) {
        await saveReportToSupabase(item);
      }
      console.log('[Supabase] Initial seed completed successfully');
    }
  } catch (err) {
    console.log('[Supabase seed check]', err);
  }
}
