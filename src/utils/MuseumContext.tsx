import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_MUSEUM_CONTENT,
  DEFAULT_VISITOR_PROGRESS,
} from '../data/defaultMuseumData';
import { MuseumContent, RoomId, VisitorProgress } from '../types/museum';
import { isSecretRoomUnlocked } from './museumLogic';
import {
  getMediaRecord,
  loadMuseumContent,
  loadVisitorProgress,
  saveMuseumContent,
  saveVisitorProgress,
} from './persistence';

interface MuseumContextValue {
  content: MuseumContent;
  updateContent: (updater: (prev: MuseumContent) => MuseumContent) => void;
  resetContentToDefaults: () => void;
  progress: VisitorProgress;
  currentRoom: RoomId;
  navigateToRoom: (room: RoomId) => void;
  markArtworkDiscovered: (id: string) => void;
  markLetterOpened: (id: string) => void;
  markMemoryExplored: (id: string) => void;
  markIntroSeen: () => void;
  toggleCandlesLit: () => void;
  resetProgress: () => void;
  justUnlockedSecret: boolean;
  dismissSecretUnlockBanner: () => void;
  mediaCache: Record<string, string>;
  registerMediaUrl: (id: string, dataUrl: string) => void;
  resolveMediaUrl: (id?: string) => string | undefined;
  prefersReducedMotion: boolean;
}

const MuseumContext = createContext<MuseumContextValue | null>(null);

export const MuseumProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [content, setContent] = useState<MuseumContent>(() => loadMuseumContent());
  const [progress, setProgress] = useState<VisitorProgress>(() =>
    loadVisitorProgress()
  );
  const [currentRoom, setCurrentRoom] = useState<RoomId>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'lobby';
      const roomParam = params.get('room') as RoomId | null;
      if (roomParam) return roomParam;
    }
    return 'entrance';
  });
  const [justUnlockedSecret, setJustUnlockedSecret] = useState(false);
  const [mediaCache, setMediaCache] = useState<Record<string, string>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', content.visualTheme);
  }, [content.visualTheme]);

  // Hydrate referenced media IDs from IndexedDB on mount
  useEffect(() => {
    const ids = new Set<string>();
    content.adoreArtworks.forEach((a) => a.imageId && ids.add(a.imageId));
    content.portraits.forEach((p) => p.imageId && ids.add(p.imageId));
    content.memories.forEach((m) => {
      if (m.imageId) ids.add(m.imageId);
      m.extraImageIds?.forEach((id) => ids.add(id));
    });
    content.storyMilestones.forEach((s) => s.imageId && ids.add(s.imageId));
    content.customExhibitions.forEach((c) => c.imageId && ids.add(c.imageId));
    if (content.secretRoom.imageId) ids.add(content.secretRoom.imageId);
    if (content.music.audioMediaId) ids.add(content.music.audioMediaId);
    if (content.music.artworkMediaId) ids.add(content.music.artworkMediaId);

    ids.forEach((id) => {
      if (!mediaCache[id]) {
        getMediaRecord(id).then((rec) => {
          if (rec) {
            setMediaCache((prev) => ({ ...prev, [id]: rec.dataUrl }));
          }
        });
      }
    });
  }, [content]);

  const updateContent = useCallback(
    (updater: (prev: MuseumContent) => MuseumContent) => {
      setContent((prev) => {
        const next = updater(prev);
        saveMuseumContent(next);
        return next;
      });
    },
    []
  );

  const resetContentToDefaults = useCallback(() => {
    setContent(DEFAULT_MUSEUM_CONTENT);
    saveMuseumContent(DEFAULT_MUSEUM_CONTENT);
  }, []);

  const updateProgress = useCallback(
    (updater: (prev: VisitorProgress) => VisitorProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveVisitorProgress(next);
        return next;
      });
    },
    []
  );

  const recordRoomVisit = useCallback(
    (room: RoomId) => {
      if (
        room === 'entrance' ||
        room === 'lobby' ||
        room === 'admin' ||
        room === 'secret-07'
      ) {
        return;
      }
      updateProgress((prev) => {
        if (prev.visitedRooms.includes(room)) return prev;
        const nextVisited = [...prev.visitedRooms, room];
        const wasUnlocked = prev.secretUnlocked;
        const nowUnlocked = wasUnlocked || isSecretRoomUnlocked(nextVisited);
        if (!wasUnlocked && nowUnlocked) {
          setJustUnlockedSecret(true);
        }
        return {
          ...prev,
          visitedRooms: nextVisited,
          secretUnlocked: nowUnlocked,
        };
      });
    },
    [updateProgress]
  );

  useEffect(() => {
    recordRoomVisit(currentRoom);
  }, [currentRoom, recordRoomVisit]);

  const navigateToRoom = useCallback(
    (room: RoomId) => {
      setCurrentRoom(room);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      recordRoomVisit(room);
    },
    [recordRoomVisit]
  );

  const markArtworkDiscovered = useCallback(
    (id: string) => {
      updateProgress((prev) =>
        prev.discoveredArtworks.includes(id)
          ? prev
          : { ...prev, discoveredArtworks: [...prev.discoveredArtworks, id] }
      );
    },
    [updateProgress]
  );

  const markLetterOpened = useCallback(
    (id: string) => {
      updateProgress((prev) =>
        prev.openedLetters.includes(id)
          ? prev
          : { ...prev, openedLetters: [...prev.openedLetters, id] }
      );
    },
    [updateProgress]
  );

  const markMemoryExplored = useCallback(
    (id: string) => {
      updateProgress((prev) =>
        prev.exploredMemories.includes(id)
          ? prev
          : { ...prev, exploredMemories: [...prev.exploredMemories, id] }
      );
    },
    [updateProgress]
  );

  const markIntroSeen = useCallback(() => {
    updateProgress((prev) => ({ ...prev, introSeen: true }));
  }, [updateProgress]);

  const toggleCandlesLit = useCallback(() => {
    updateProgress((prev) => ({ ...prev, candlesLit: !prev.candlesLit }));
  }, [updateProgress]);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_VISITOR_PROGRESS);
    saveVisitorProgress(DEFAULT_VISITOR_PROGRESS);
    setJustUnlockedSecret(false);
  }, []);

  const registerMediaUrl = useCallback((id: string, dataUrl: string) => {
    setMediaCache((prev) => ({ ...prev, [id]: dataUrl }));
  }, []);

  const resolveMediaUrl = useCallback(
    (id?: string) => (id ? mediaCache[id] : undefined),
    [mediaCache]
  );

  const value = useMemo<MuseumContextValue>(
    () => ({
      content,
      updateContent,
      resetContentToDefaults,
      progress,
      currentRoom,
      navigateToRoom,
      markArtworkDiscovered,
      markLetterOpened,
      markMemoryExplored,
      markIntroSeen,
      toggleCandlesLit,
      resetProgress,
      justUnlockedSecret,
      dismissSecretUnlockBanner: () => setJustUnlockedSecret(false),
      mediaCache,
      registerMediaUrl,
      resolveMediaUrl,
      prefersReducedMotion,
    }),
    [
      content,
      updateContent,
      resetContentToDefaults,
      progress,
      currentRoom,
      navigateToRoom,
      markArtworkDiscovered,
      markLetterOpened,
      markMemoryExplored,
      markIntroSeen,
      toggleCandlesLit,
      resetProgress,
      justUnlockedSecret,
      mediaCache,
      registerMediaUrl,
      resolveMediaUrl,
      prefersReducedMotion,
    ]
  );

  return (
    <MuseumContext.Provider value={value}>{children}</MuseumContext.Provider>
  );
};

export function useMuseum(): MuseumContextValue {
  const ctx = useContext(MuseumContext);
  if (!ctx) {
    throw new Error('useMuseum must be used within a MuseumProvider');
  }
  return ctx;
}
