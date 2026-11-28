import {
  DEFAULT_MUSEUM_CONTENT,
  DEFAULT_VISITOR_PROGRESS,
} from '../data/defaultMuseumData';
import { MuseumContent, VisitorProgress } from '../types/museum';
import { mergeMuseumContent } from './museumLogic';

const CONTENT_STORAGE_KEY = 'museum_of_raya_content_v1';
const PROGRESS_STORAGE_KEY = 'museum_of_raya_progress_v1';
const DB_NAME = 'museum_of_raya_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'media';

export function loadMuseumContent(): MuseumContent {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return DEFAULT_MUSEUM_CONTENT;
    const parsed = JSON.parse(raw) as Partial<MuseumContent>;
    const merged = mergeMuseumContent(DEFAULT_MUSEUM_CONTENT, parsed);

    if (
      Array.isArray(parsed.memories) &&
      parsed.memories.length === 0 &&
      parsed.exhibitionTitles?.room03Subtitle ===
        'Exhibition 03 · A living archive waiting for shared chapters'
    ) {
      merged.memories = DEFAULT_MUSEUM_CONTENT.memories;
      merged.exhibitionTitles.room03Subtitle =
        DEFAULT_MUSEUM_CONTENT.exhibitionTitles.room03Subtitle;
      saveMuseumContent(merged);
    }

    return merged;
  } catch {
    return DEFAULT_MUSEUM_CONTENT;
  }
}

export function saveMuseumContent(content: MuseumContent): void {
  try {
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
  } catch (err) {
    console.warn('Unable to save museum content to localStorage:', err);
  }
}

export function loadVisitorProgress(): VisitorProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_VISITOR_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<VisitorProgress>;
    return {
      ...DEFAULT_VISITOR_PROGRESS,
      ...parsed,
      visitedRooms: Array.isArray(parsed.visitedRooms) ? parsed.visitedRooms : [],
      discoveredArtworks: Array.isArray(parsed.discoveredArtworks)
        ? parsed.discoveredArtworks
        : [],
      openedLetters: Array.isArray(parsed.openedLetters) ? parsed.openedLetters : [],
      exploredMemories: Array.isArray(parsed.exploredMemories)
        ? parsed.exploredMemories
        : [],
    };
  } catch {
    return DEFAULT_VISITOR_PROGRESS;
  }
}

export function saveVisitorProgress(progress: VisitorProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.warn('Unable to save visitor progress to localStorage:', err);
  }
}

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export interface StoredMediaRecord {
  id: string;
  mimeType: string;
  name: string;
  dataUrl: string;
  createdAt: number;
}

export async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function saveMediaFile(
  file: File,
  customId?: string
): Promise<StoredMediaRecord> {
  const dataUrl = await fileToDataUrl(file);
  const record: StoredMediaRecord = {
    id:
      customId ||
      `media-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    mimeType: file.type || 'application/octet-stream',
    name: file.name,
    dataUrl,
    createdAt: Date.now(),
  };

  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  return record;
}

export async function getMediaRecord(
  id: string
): Promise<StoredMediaRecord | null> {
  try {
    const db = await openMediaDb();
    const record = await new Promise<StoredMediaRecord | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve((req.result as StoredMediaRecord) || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return record;
  } catch {
    return null;
  }
}

export async function deleteMediaRecord(id: string): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // ignore cleanup error
  }
}

export async function listAllMediaRecords(): Promise<StoredMediaRecord[]> {
  try {
    const db = await openMediaDb();
    const records = await new Promise<StoredMediaRecord[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve((req.result as StoredMediaRecord[]) || []);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return records;
  } catch {
    return [];
  }
}
