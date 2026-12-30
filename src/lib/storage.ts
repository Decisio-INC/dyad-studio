import fs from 'fs';
import path from 'path';
import { getServerSupabaseClient } from './supabase';
import { MediaAsset } from '@/types/database';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'screenshots', 'uploads');
const ALLOWED_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/avif',
  'image/svg+xml',
];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export interface UploadResult {
  url: string;
  filename: string;
  sizeBytes: number;
  mimeType: string;
}

/**
 * Ensures upload folder exists.
 */
function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

/**
 * Saves an uploaded screenshot to Supabase Storage or local public folder.
 */
export async function saveScreenshot(
  fileBuffer: Buffer,
  originalFilename: string,
  mimeType: string
): Promise<UploadResult> {
  if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
    throw new Error('Format de fichier non supporté. Formats acceptés : WebP, AVIF, PNG, JPG, SVG.');
  }

  if (fileBuffer.length > MAX_FILE_SIZE) {
    throw new Error('Taille de fichier supérieure à la limite autorisée (5 Mo).');
  }

  const ext = path.extname(originalFilename) || '.webp';
  const cleanBase = path.basename(originalFilename, ext).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const filename = `${cleanBase}-${Date.now()}${ext}`;

  // Attempt Supabase Storage
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase.storage
        .from('product-screenshots')
        .upload(filename, fileBuffer, {
          contentType: mimeType,
          upsert: true,
        });

      if (!error && data) {
        const { data: publicUrlData } = supabase.storage
          .from('product-screenshots')
          .getPublicUrl(filename);

        return {
          url: publicUrlData.publicUrl,
          filename,
          sizeBytes: fileBuffer.length,
          mimeType,
        };
      }
    } catch (e) {
      console.warn('[DYAD Storage] Supabase storage upload failed, saving locally:', e);
    }
  }

  // Local filesystem fallback
  ensureUploadDir();
  const filePath = path.join(UPLOAD_DIR, filename);
  fs.writeFileSync(filePath, fileBuffer);

  return {
    url: `/screenshots/uploads/${filename}`,
    filename,
    sizeBytes: fileBuffer.length,
    mimeType,
  };
}

/**
 * Lists all uploaded media files in the library.
 */
export async function listMediaAssets(): Promise<MediaAsset[]> {
  const assets: MediaAsset[] = [];

  // Check Supabase Storage
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase.storage
        .from('product-screenshots')
        .list('', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } });

      if (!error && data) {
        for (const item of data) {
          const { data: publicUrlData } = supabase.storage
            .from('product-screenshots')
            .getPublicUrl(item.name);

          assets.push({
            id: item.id || item.name,
            name: item.name,
            url: publicUrlData.publicUrl,
            size_bytes: item.metadata?.size || 0,
            created_at: item.created_at || new Date().toISOString(),
            dimensions: '390 × 844',
          });
        }
      }
    } catch (e) {
      console.warn('[DYAD Storage] Supabase list failed:', e);
    }
  }

  // Also include built-in/local screenshots
  const publicScreenshotsDir = path.join(process.cwd(), 'public', 'screenshots');
  if (fs.existsSync(publicScreenshotsDir)) {
    const files = fs.readdirSync(publicScreenshotsDir);
    for (const file of files) {
      const fullPath = path.join(publicScreenshotsDir, file);
      const stat = fs.statSync(fullPath);
      if (!stat.isDirectory()) {
        assets.push({
          id: file,
          name: file,
          url: `/screenshots/${file}`,
          size_bytes: stat.size,
          created_at: stat.mtime.toISOString(),
          dimensions: '390 × 844',
          product_name: file.replace(/\.[^/.]+$/, '').replace('-', ' ').toUpperCase(),
        });
      }
    }
  }

  // Check upload subfolder
  ensureUploadDir();
  const uploadFiles = fs.readdirSync(UPLOAD_DIR);
  for (const file of uploadFiles) {
    const fullPath = path.join(UPLOAD_DIR, file);
    const stat = fs.statSync(fullPath);
    if (!stat.isDirectory()) {
      assets.push({
        id: `upload-${file}`,
        name: file,
        url: `/screenshots/uploads/${file}`,
        size_bytes: stat.size,
        created_at: stat.mtime.toISOString(),
        dimensions: '390 × 844',
      });
    }
  }

  return assets;
}

/**
 * Deletes a media asset by name/path.
 */
export async function deleteMediaAsset(filename: string): Promise<boolean> {
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.storage.from('product-screenshots').remove([filename]);
    } catch (e) {
      console.warn('[DYAD Storage] Supabase remove failed:', e);
    }
  }

  const uploadPath = path.join(UPLOAD_DIR, filename);
  if (fs.existsSync(uploadPath)) {
    try {
      fs.unlinkSync(uploadPath);
      return true;
    } catch {
      return false;
    }
  }
  return true;
}
