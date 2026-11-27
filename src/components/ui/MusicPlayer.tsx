import React, { useEffect, useRef, useState } from 'react';
import {
  Music,
  Pause,
  Play,
  Repeat,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { formatAudioTime } from '../../utils/museumLogic';
import { saveMediaFile } from '../../utils/persistence';
import { CoupleDoodleSvg } from './CharacterDoodles';

interface MusicPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  onStatusChange?: (isPlaying: boolean) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isOpen,
  onClose,
  onStatusChange,
}) => {
  const {
    content,
    updateContent,
    resolveMediaUrl,
    registerMediaUrl,
    currentRoom,
  } = useMuseum();

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [repeat, setRepeat] = useState(true);
  const [volume, setVolume] = useState(0.65);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);

  const audioUrl = resolveMediaUrl(content.music.audioMediaId);
  const artworkUrl = resolveMediaUrl(content.music.artworkMediaId);

  useEffect(() => {
    onStatusChange?.(isPlaying);
  }, [isPlaying, onStatusChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.loop = repeat;
  }, [volume, isMuted, repeat]);

  // Subtle volume dip & smooth recovery on room transitions ONLY when user already enabled music
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isPlaying || isMuted) return;
    audio.volume = Math.max(0.15, volume * 0.65);
    const timer = window.setTimeout(() => {
      if (audioRef.current && !isMuted) {
        audioRef.current.volume = volume;
      }
    }, 450);
    return () => window.clearTimeout(timer);
  }, [currentRoom, isPlaying, isMuted, volume]);

  const togglePlay = async () => {
    if (!audioUrl) {
      setNotice(
        'No audio recording is attached yet. Choose a licensed audio file below to play “Raya’s Kannada Melody”.'
      );
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    setNotice(null);
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setNotice('Unable to start playback. Please select an MP3, WAV, or M4A audio file.');
      }
    }
  };

  const handleUploadAudio = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const rec = await saveMediaFile(file, 'music-raya-melody');
      registerMediaUrl(rec.id, rec.dataUrl);
      updateContent((prev) => ({
        ...prev,
        music: {
          ...prev.music,
          audioMediaId: rec.id,
        },
      }));
      setNotice(`Loaded “${file.name}”. Press Play whenever you would like to listen.`);
      setIsPlaying(false);
    } catch {
      setNotice('Could not store audio file in browser storage.');
    }
    e.target.value = '';
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={audioUrl}
        onTimeUpdate={() =>
          setCurrentTime(audioRef.current?.currentTime || 0)
        }
        onLoadedMetadata={() =>
          setDuration(audioRef.current?.duration || 0)
        }
        onEnded={() => {
          if (!repeat) setIsPlaying(false);
        }}
      />

      {isOpen && (
        <aside
          aria-label="Kannada Music Player"
          className="fixed bottom-20 right-4 z-40 w-[min(360px,calc(100vw-2rem))] rounded-2xl p-5 shadow-2xl museum-glass text-[#30243A]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#C6A36A]/40 bg-[#FBF8F3] flex items-center justify-center">
                {artworkUrl ? (
                  <img
                    src={artworkUrl}
                    alt={content.music.trackTitle}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <CoupleDoodleSvg variant="bench" className="h-full w-full" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8065A5]">
                  Kannada Melody
                </p>
                <h3 className="font-editorial text-lg font-medium text-[#30243A] truncate">
                  {content.music.trackTitle}
                </h3>
                <p className="text-xs text-[#65566E] truncate">
                  {content.music.artist}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close music player"
              className="rounded-lg p-1.5 text-[#65566E] hover:bg-[#30243A]/8 hover:text-[#30243A] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[#65566E]">
            {content.music.subtitle}
          </p>

          {/* Progress Bar */}
          <div className="mt-4">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={duration ? currentTime : 0}
              disabled={!audioUrl}
              onChange={handleSeek}
              aria-label="Audio progress"
              className="w-full accent-[#8065A5] cursor-pointer disabled:opacity-40"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#65566E] tabular-nums">
              <span>{formatAudioTime(currentTime)}</span>
              <span>{duration ? formatAudioTime(duration) : '—:—'}</span>
            </div>
          </div>

          {/* Tactile Neumorphic Controls */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setRepeat((r) => !r)}
              aria-label={repeat ? 'Disable repeat' : 'Enable repeat'}
              aria-pressed={repeat}
              className={`rounded-xl p-2.5 transition-all ${
                repeat
                  ? 'neu-inset text-[#8065A5]'
                  : 'neu-surface text-[#65566E]'
              }`}
            >
              <Repeat className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              className="neu-surface flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-[#30243A] hover:text-[#8065A5] transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              aria-pressed={isMuted}
              className={`rounded-xl p-2.5 transition-all ${
                isMuted
                  ? 'neu-inset text-[#8065A5]'
                  : 'neu-surface text-[#65566E]'
              }`}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Volume */}
          <div className="mt-3 flex items-center gap-2.5">
            <span className="text-[11px] text-[#65566E]">Volume</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setIsMuted(false);
                setVolume(Number(e.target.value));
              }}
              aria-label="Volume level"
              className="w-full accent-[#C6A36A] cursor-pointer"
            />
          </div>

          {notice && (
            <p className="mt-3 rounded-xl bg-[#B69AD6]/14 px-3 py-2 text-xs leading-relaxed text-[#30243A]">
              {notice}
            </p>
          )}

          {/* Attach licensed / personal audio file */}
          <div className="mt-3.5 flex items-center justify-between border-t border-[#49372D]/10 pt-3">
            <span className="text-[11px] text-[#65566E]">
              {audioUrl ? 'Custom audio loaded' : 'Awaiting audio file'}
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleUploadAudio}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8065A5] hover:text-[#30243A] transition-colors"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{audioUrl ? 'Replace file' : 'Attach audio'}</span>
            </button>
          </div>
        </aside>
      )}
    </>
  );
};
