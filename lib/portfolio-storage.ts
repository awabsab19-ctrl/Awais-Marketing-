'use client';

import type { PortfolioContent } from './portfolio-types';

const CONTENT_STORAGE_KEY = 'awais_portfolio_content_v1';
const PROFILE_IMAGE_KEY = 'awais_profile_image_v1';
const DB_NAME = 'awais_portfolio_media_db';
const STORE_NAME = 'media';

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMediaAsset(key: string, dataUrl: string | null): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      if (dataUrl === null) {
        store.delete(key);
      } else {
        store.put(dataUrl, key);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    if (typeof window !== 'undefined') {
      try {
        if (dataUrl === null) {
          window.localStorage.removeItem(key);
        } else {
          window.localStorage.setItem(key, dataUrl);
        }
      } catch {
        // Ignore quota errors on fallback
      }
    }
  }
}

export async function loadMediaAsset(key: string): Promise<string | null> {
  try {
    const db = await openMediaDb();
    const result = await new Promise<string | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as string | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return result;
  } catch {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem(key);
    }
    return null;
  }
}

export async function saveProfilePhoto(dataUrl: string | null): Promise<void> {
  await saveMediaAsset(PROFILE_IMAGE_KEY, dataUrl);
}

export async function loadProfilePhoto(): Promise<string | null> {
  return loadMediaAsset(PROFILE_IMAGE_KEY);
}

export function loadStoredPortfolioContent(): Partial<PortfolioContent> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<PortfolioContent>;
  } catch {
    return null;
  }
}

export function saveStoredPortfolioContent(content: PortfolioContent): void {
  if (typeof window === 'undefined') return;
  try {
    // Strip large inline base64 images from localStorage JSON if needed?
    // Keeping project data URLs compressed keeps this well within limits,
    // and we also store uploaded project images safely.
    window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Fallback if storage quota is tight: save text fields without oversized data URLs
    try {
      const lightweight: PortfolioContent = {
        ...content,
        portfolio: {
          ...content.portfolio,
          projects: content.portfolio.projects.map((p) => ({
            ...p,
            imageUrl:
              p.imageUrl && p.imageUrl.startsWith('data:') ? null : p.imageUrl,
          })),
        },
      };
      window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(lightweight));
    } catch {
      // Ignore unrecoverable storage errors
    }
  }
}

export async function clearAllStoredPortfolioData(): Promise<void> {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(CONTENT_STORAGE_KEY);
  }
  await saveProfilePhoto(null);
}

export function processImageFile(
  file: File,
  maxDimension = 1200,
  quality = 0.86
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const rawResult = reader.result;
      if (typeof rawResult !== 'string') {
        reject(new Error('Invalid image format.'));
        return;
      }

      const img = new window.Image();
      img.onerror = () => reject(new Error('Failed to decode image.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawResult);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputType, quality));
      };
      img.src = rawResult;
    };
    reader.readAsDataURL(file);
  });
}
