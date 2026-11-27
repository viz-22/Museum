import React, { useState } from 'react';
import {
  ArrowUpRight,
  CalendarHeart,
  Compass,
  Heart,
  Lock,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { isSecretRoomUnlocked } from '../../utils/museumLogic';
import { RoomId } from '../../types/museum';
import { Lobby3DScene } from '../three/Lobby3DScene';
import { LavenderSprigSvg } from '../ui/BotanicalIllustrations';

export const MuseumLobby: React.FC = () => {
  const {
    content,
    progress,
    navigateToRoom,
    prefersReducedMotion,
  } = useMuseum();
  const [hoveredRoom, setHoveredRoom] = useState<RoomId | null>(null);

  const secretUnlocked =
    progress.secretUnlocked || isSecretRoomUnlocked(progress.visitedRooms);

  const primaryExhibitions: {
    id: RoomId;
    number: string;
    title: string;
    subtitle: string;
    accent: string;
  }[] = [
    {
      id: 'room-01',
      number: '01',
      title: content.exhibitionTitles.room01Title,
      subtitle: 'Twelve gold-framed studies in warmth and character',
      accent: 'from-[#F6EBD8] to-[#F8F5EF]',
    },
    {
      id: 'room-02',
      number: '02',
      title: content.exhibitionTitles.room02Title,
      subtitle: 'Illustrated sketchbook gallery & character doodles',
      accent: 'from-[#F4E3E7] to-[#F8F5EF]',
    },
    {
      id: 'room-03',
      number: '03',
      title: content.exhibitionTitles.room03Title,
      subtitle: 'Cinematic scrapbook timeline of shared moments',
      accent: 'from-[#EAE1F5] to-[#F8F5EF]',
    },
    {
      id: 'room-04',
      number: '04',
      title: content.exhibitionTitles.room04Title,
      subtitle: 'Travel, rainy afternoons & quiet hopes for someday',
      accent: 'from-[#E4EEF4] to-[#F8F5EF]',
    },
    {
      id: 'room-05',
      number: '05',
      title: content.exhibitionTitles.room05Title,
      subtitle: 'Walnut writing desk, wax-sealed envelopes & featured letter',
      accent: 'from-[#EFE6D8] to-[#F8F5EF]',
    },
    {
      id: 'room-06',
      number: '06',
      title: content.exhibitionTitles.room06Title,
      subtitle: 'Midnight plum sanctuary & champagne-gold sculpture',
      accent: 'from-[#E3D8F0] to-[#F8F5EF]',
    },
  ];

  const roomLabelMap: Partial<Record<RoomId, string>> = {
    'room-01': `01 · ${content.exhibitionTitles.room01Title}`,
    'room-02': `02 · ${content.exhibitionTitles.room02Title}`,
    'room-03': `03 · ${content.exhibitionTitles.room03Title}`,
    'room-04': `04 · ${content.exhibitionTitles.room04Title}`,
    'room-05': `05 · ${content.exhibitionTitles.room05Title}`,
    'room-06': `06 · ${content.exhibitionTitles.room06Title}`,
    'secret-07': `07 · ${content.secretRoom.title}`,
  };

  return (
    <main className="pb-28">
      {/* 3D Rotunda Stage */}
      <section className="relative h-[440px] sm:h-[540px] w-full overflow-hidden border-b border-[#C6A36A]/30 bg-[#EFE9DF]">
        <Lobby3DScene
          secretUnlocked={secretUnlocked}
          simplifiedMode={content.simplified3DMode}
          reducedMotion={prefersReducedMotion}
          onSelectRoom={navigateToRoom}
          onHoverRoom={setHoveredRoom}
        />

        {/* Subtle Non-Obstructing Corner Caption */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:right-auto sm:bottom-auto sm:top-5 sm:left-8 max-w-md rounded-xl bg-[#F8F5EF]/92 px-4 py-2.5 sm:py-3 border border-[#C6A36A]/40 shadow-sm">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#8065A5]">
            Central Rotunda
          </p>
          <h1 className="mt-0.5 font-display text-xl sm:text-3xl font-medium text-[#30243A]">
            {content.mainTagline}
          </h1>
          <p className="hidden sm:block mt-1 text-xs text-[#65566E]">
            {hoveredRoom && roomLabelMap[hoveredRoom]
              ? `Click doorway to enter: ${roomLabelMap[hoveredRoom]}`
              : 'Click any illuminated archway or use WASD / Arrow keys to stroll.'}
          </p>
        </div>
      </section>

      {/* Editorial Museum Wings Directory */}
      <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#49372D]/12 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8065A5]">
              Six Primary Wings
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#30243A]">
              Explore the Exhibitions
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#65566E] leading-relaxed">
            This museum celebrates not only how much I care about you, but everything that makes you the beautiful person you are.
          </p>
        </div>

        {/* Six Exhibition Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {primaryExhibitions.map((room) => {
            const visited = progress.visitedRooms.includes(room.id);
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => navigateToRoom(room.id)}
                className={`group relative flex flex-col justify-between rounded-2xl border border-[#C6A36A]/35 bg-gradient-to-br ${room.accent} p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#8065A5]/60 hover:shadow-md`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#8065A5]">
                    <span className="font-medium tracking-[0.16em] uppercase">
                      Exhibition {room.number}
                    </span>
                    <span className="text-[11px] text-[#65566E]">
                      {visited ? 'Explored' : 'Open'}
                    </span>
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-medium text-[#30243A] group-hover:text-[#8065A5] transition-colors">
                    {room.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#65566E] leading-relaxed">
                    {room.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#49372D]/10 pt-3 text-xs font-medium text-[#30243A]">
                  <span>Enter Gallery</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C6A36A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Special Curated Wings: Favourites, Story of You, Birthday */}
        <div className="mt-14">
          <div className="flex items-center gap-3 mb-6">
            <LavenderSprigSvg className="h-8 w-8" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8065A5]">
                Special Pavilions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#30243A]">
                Your Favourites, Story &amp; Celebration
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => navigateToRoom('favourites')}
              className="group rounded-2xl border border-[#C6A36A]/35 bg-white/85 p-6 text-left transition-all hover:-translate-y-1 hover:border-[#8065A5]"
            >
              <div className="flex items-center justify-between text-xs text-[#8065A5]">
                <span className="uppercase tracking-[0.16em]">Pavilion A</span>
                <Heart className="h-4 w-4 text-[#D6A6AE]" />
              </div>
              <h3 className="mt-3 font-editorial text-xl text-[#30243A]">
                {content.exhibitionTitles.favouritesTitle}
              </h3>
              <p className="mt-2 text-sm text-[#65566E]">
                Range Rover in 3D, lavender &amp; sunflower gardens, elaichi chai, pasta, luxury heels, and donuts.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigateToRoom('story')}
              className="group rounded-2xl border border-[#C6A36A]/35 bg-white/85 p-6 text-left transition-all hover:-translate-y-1 hover:border-[#8065A5]"
            >
              <div className="flex items-center justify-between text-xs text-[#8065A5]">
                <span className="uppercase tracking-[0.16em]">Pavilion B</span>
                <MapPin className="h-4 w-4 text-[#8065A5]" />
              </div>
              <h3 className="mt-3 font-editorial text-xl text-[#30243A]">
                {content.exhibitionTitles.storyTitle}
              </h3>
              <p className="mt-2 text-sm text-[#65566E]">
                From Challakere and Shimoga to Mangalore and Infosys—a tribute to your journey.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigateToRoom('birthday')}
              className="group rounded-2xl border border-[#C6A36A]/35 bg-white/85 p-6 text-left transition-all hover:-translate-y-1 hover:border-[#8065A5]"
            >
              <div className="flex items-center justify-between text-xs text-[#8065A5]">
                <span className="uppercase tracking-[0.16em]">January 20</span>
                <CalendarHeart className="h-4 w-4 text-[#C6A36A]" />
              </div>
              <h3 className="mt-3 font-editorial text-xl text-[#30243A]">
                Birthday Installation
              </h3>
              <p className="mt-2 text-sm text-[#65566E]">
                Candles, a sunflower bouquet, and a letter for the day the world grew brighter.
              </p>
            </button>
          </div>
        </div>

        {/* Custom Added Exhibitions from Admin */}
        {content.customExhibitions.length > 0 && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.customExhibitions.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => navigateToRoom(`custom-${ex.id}`)}
                className="rounded-2xl border border-[#C6A36A]/40 bg-white/85 p-6 text-left hover:border-[#8065A5] transition-all"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-[#8065A5]">
                  Wing {ex.number}
                </p>
                <h3 className="mt-2 font-editorial text-xl text-[#30243A]">
                  {ex.title}
                </h3>
                <p className="mt-1 text-sm text-[#65566E]">{ex.subtitle}</p>
              </button>
            ))}
          </div>
        )}

        {/* Hidden Seventh Room Card (subtle lock or radiant golden reveal) */}
        <div className="mt-12">
          {secretUnlocked ? (
            <button
              type="button"
              onClick={() => navigateToRoom('secret-07')}
              className="w-full rounded-2xl border border-[#C6A36A] bg-gradient-to-r from-[#30243A] via-[#412E50] to-[#30243A] p-7 text-left text-[#F8F5EF] shadow-xl hover:brightness-110 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E6C587]">
                  <Sparkles className="h-4 w-4" />
                  <span>Secret Seventh Room Unlocked</span>
                </p>
                <h3 className="mt-2 font-display text-3xl text-[#F8F5EF]">
                  {content.secretRoom.title}
                </h3>
                <p className="mt-1 text-sm text-[#E3D4F4]">
                  A quiet golden doorway has opened at the far end of the rotunda.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#C6A36A] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#30243A] shrink-0">
                <span>Open Golden Door</span>
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#C6A36A]/45 bg-[#F1ECE3]/65 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C6A36A]/18 text-[#65566E]">
                  <Lock className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-editorial text-base text-[#30243A]">
                    One Hidden Golden Door
                  </p>
                  <p className="text-xs text-[#65566E]">
                    Visit all six primary exhibitions (01–06) to reveal the seventh room.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8065A5] tabular-nums">
                <Compass className="h-3.5 w-3.5" />
                <span>
                  {
                    ['room-01', 'room-02', 'room-03', 'room-04', 'room-05', 'room-06'].filter((id) =>
                      progress.visitedRooms.includes(id)
                    ).length
                  }{' '}
                  / 6 visited
                </span>
              </span>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
