import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Home,
  Lock,
  Menu,
  Music,
  Settings2,
  Sparkles,
  X,
} from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { isSecretRoomUnlocked } from '../../utils/museumLogic';
import { RoomId } from '../../types/museum';

interface FloatingNavProps {
  onOpenPassport: () => void;
  onToggleMusic: () => void;
  musicPlaying: boolean;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({
  onOpenPassport,
  onToggleMusic,
  musicPlaying,
}) => {
  const { content, progress, currentRoom, navigateToRoom } = useMuseum();
  const [directoryOpen, setDirectoryOpen] = useState(false);

  if (currentRoom === 'entrance') return null;

  const secretUnlocked =
    progress.secretUnlocked || isSecretRoomUnlocked(progress.visitedRooms);

  const directoryItems: {
    id: RoomId;
    label: string;
    subtitle: string;
    locked?: boolean;
  }[] = [
    {
      id: 'lobby',
      label: 'Grand Rotunda Lobby',
      subtitle: 'Central Hall & Sunflower Plinth',
    },
    {
      id: 'room-01',
      label: `01. ${content.exhibitionTitles.room01Title}`,
      subtitle: 'Framed Artworks Gallery',
    },
    {
      id: 'room-02',
      label: `02. ${content.exhibitionTitles.room02Title}`,
      subtitle: 'Portrait Exhibition',
    },
    {
      id: 'room-03',
      label: `03. ${content.exhibitionTitles.room03Title}`,
      subtitle: 'Scrapbook Memory Archive',
    },
    {
      id: 'room-04',
      label: `04. ${content.exhibitionTitles.room04Title}`,
      subtitle: 'Hopes & Future Dreams',
    },
    {
      id: 'room-05',
      label: `05. ${content.exhibitionTitles.room05Title}`,
      subtitle: 'The Walnut Literary Study',
    },
    {
      id: 'room-06',
      label: `06. ${content.exhibitionTitles.room06Title}`,
      subtitle: 'The Heart of the Museum',
    },
    {
      id: 'favourites',
      label: content.exhibitionTitles.favouritesTitle,
      subtitle: 'Range Rover, Chai, Sunflowers & More',
    },
    {
      id: 'story',
      label: content.exhibitionTitles.storyTitle,
      subtitle: 'Biographical Timeline',
    },
    {
      id: 'birthday',
      label: 'January 20 Pavilion',
      subtitle: 'The Birthday Celebration',
    },
    ...content.customExhibitions.map((ex) => ({
      id: `custom-${ex.id}` as RoomId,
      label: `${ex.number}. ${ex.title}`,
      subtitle: ex.subtitle,
    })),
    ...(secretUnlocked
      ? [
          {
            id: 'secret-07' as RoomId,
            label: `07. ${content.secretRoom.title}`,
            subtitle: 'Unlocked Golden Sanctuary',
          },
        ]
      : [
          {
            id: 'secret-07' as RoomId,
            label: '07. Hidden Golden Door',
            subtitle: 'Unlocks after visiting Rooms 01–06',
            locked: true,
          },
        ]),
  ];

  const handleNav = (room: RoomId) => {
    navigateToRoom(room);
    setDirectoryOpen(false);
  };

  return (
    <>
      {/* Top 3-Zone Header Bar (Brand | 4 concise links | 1 Primary CTA) */}
      <header className="sticky top-0 z-30 border-b border-[#49372D]/12 bg-[#F8F5EF]/92 px-4 sm:px-8 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNav('lobby')}
            className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#30243A] whitespace-nowrap shrink-0 text-left hover:text-[#8065A5] transition-colors"
          >
            {content.museumName}
          </button>

          <nav
            aria-label="Primary Museum Wings"
            className="hidden lg:flex items-center gap-6 text-sm text-[#65566E]"
          >
            <button
              type="button"
              onClick={() => handleNav('lobby')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#30243A] ${
                currentRoom === 'lobby' ? 'text-[#30243A] font-medium underline underline-offset-4 decoration-[#C6A36A]' : ''
              }`}
            >
              Lobby
            </button>
            <button
              type="button"
              onClick={() => handleNav('favourites')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#30243A] ${
                currentRoom === 'favourites' ? 'text-[#30243A] font-medium underline underline-offset-4 decoration-[#C6A36A]' : ''
              }`}
            >
              Favourites
            </button>
            <button
              type="button"
              onClick={() => handleNav('story')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#30243A] ${
                currentRoom === 'story' ? 'text-[#30243A] font-medium underline underline-offset-4 decoration-[#C6A36A]' : ''
              }`}
            >
              Story of You
            </button>
            <button
              type="button"
              onClick={() => handleNav('birthday')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#30243A] ${
                currentRoom === 'birthday' ? 'text-[#30243A] font-medium underline underline-offset-4 decoration-[#C6A36A]' : ''
              }`}
            >
              Jan 20
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDirectoryOpen(true)}
              aria-label="Open Exhibition Directory"
              className="inline-flex items-center gap-2 rounded-lg bg-[#30243A] px-3.5 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#49372D] transition-colors whitespace-nowrap shrink-0"
            >
              <Menu className="h-3.5 w-3.5" />
              <span>Directory</span>
            </button>
          </div>
        </div>
      </header>

      {/* Discreet Floating Bottom Control Dock */}
      <div className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 max-w-[calc(100vw-1.5rem)]">
        <div className="flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#C6A36A]/55 bg-[#30243A]/95 px-3 py-1.5 shadow-xl text-[#F8F5EF]">
          {currentRoom !== 'lobby' && (
            <button
              type="button"
              onClick={() => handleNav('lobby')}
              aria-label="Return to Central Lobby"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#F8F5EF] hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <Home className="h-3.5 w-3.5 text-[#E6C587]" />
              <span className="hidden sm:inline">Lobby</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setDirectoryOpen(true)}
            aria-label="Exhibition Directory"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#F8F5EF] hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <Compass className="h-3.5 w-3.5 text-[#CBB1E8]" />
            <span>Rooms</span>
          </button>

          <button
            type="button"
            onClick={onOpenPassport}
            aria-label="Open Museum Passport"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#F8F5EF] hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#E6C587]" />
            <span>Passport</span>
            <span className="text-[11px] text-[#CBB1E8] tabular-nums">
              {progress.visitedRooms.length}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label="Toggle Kannada Music Player"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              musicPlaying
                ? 'bg-[#B69AD6] text-[#24192E]'
                : 'text-[#F8F5EF] hover:bg-white/10'
            }`}
          >
            <Music className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Music</span>
          </button>

          {secretUnlocked && (
            <button
              type="button"
              onClick={() => handleNav('secret-07')}
              aria-label="Enter Secret Seventh Room"
              className="inline-flex items-center gap-1 rounded-full bg-[#C6A36A] px-3 py-1.5 text-xs font-medium text-[#30243A] hover:bg-[#D8B67D] transition-colors whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">7th Room</span>
            </button>
          )}
        </div>
      </div>

      {/* Exhibition Directory Slide-Over Drawer */}
      {directoryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Exhibition Directory"
          className="fixed inset-0 z-50 flex justify-end bg-[#30243A]/50"
          onClick={() => setDirectoryOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-[#F8F5EF] p-6 shadow-2xl border-l border-[#C6A36A]/35 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#49372D]/12 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8065A5]">
                  Exhibition Directory
                </p>
                <h2 className="font-display text-2xl font-medium text-[#30243A]">
                  Walk Through Every Wing
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDirectoryOpen(false)}
                aria-label="Close directory"
                className="rounded-lg p-2 text-[#65566E] hover:bg-[#30243A]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2 flex-1">
              {directoryItems.map((item) => {
                const isActive = currentRoom === item.id;
                const isVisited = progress.visitedRooms.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={item.locked}
                    onClick={() => handleNav(item.id)}
                    className={`w-full rounded-xl border px-4 py-3 text-left transition-all flex items-center justify-between gap-3 ${
                      item.locked
                        ? 'border-[#49372D]/10 bg-[#EFE9DF]/60 opacity-65 cursor-not-allowed'
                        : isActive
                        ? 'border-[#8065A5] bg-[#B69AD6]/15'
                        : 'border-[#49372D]/10 bg-white/80 hover:border-[#C6A36A]/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-editorial text-sm font-medium text-[#30243A] truncate">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#65566E] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                    {item.locked ? (
                      <Lock className="h-4 w-4 shrink-0 text-[#65566E]" />
                    ) : isVisited ? (
                      <span className="text-[11px] text-[#8065A5] shrink-0">
                        Visited
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-[#49372D]/12 pt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleNav('entrance')}
                className="text-xs text-[#65566E] hover:text-[#30243A] underline underline-offset-4"
              >
                Replay Opening Entrance
              </button>
              <button
                type="button"
                onClick={() => handleNav('admin')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#49372D]/20 px-3 py-1.5 text-xs font-medium text-[#30243A] hover:bg-[#30243A]/5"
              >
                <Settings2 className="h-3.5 w-3.5 text-[#8065A5]" />
                <span>Curator Studio</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
