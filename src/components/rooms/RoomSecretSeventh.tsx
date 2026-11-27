import React from 'react';
import { ArrowLeft, Lock, Sparkles } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { isSecretRoomUnlocked } from '../../utils/museumLogic';
import { SunflowerIllustration } from '../ui/BotanicalIllustrations';
import { CoupleDoodleSvg } from '../ui/CharacterDoodles';

export const RoomSecretSeventh: React.FC = () => {
  const { content, progress, navigateToRoom } = useMuseum();

  const unlocked =
    progress.secretUnlocked || isSecretRoomUnlocked(progress.visitedRooms);

  if (!unlocked) {
    return (
      <main className="mx-auto max-w-2xl px-6 pt-20 pb-28 text-center">
        <div className="rounded-2xl border border-[#C6A36A]/45 bg-white/85 p-10 shadow-sm">
          <Lock className="mx-auto h-8 w-8 text-[#8065A5]" />
          <h1 className="mt-4 font-display text-3xl text-[#30243A]">
            The Golden Door Remains Closed
          </h1>
          <p className="mt-3 text-sm text-[#65566E] leading-relaxed">
            Explore all six primary exhibitions (Rooms 01–06) to unlock this final sanctuary.
          </p>
          <button
            type="button"
            onClick={() => navigateToRoom('lobby')}
            className="mt-6 rounded-full bg-[#30243A] px-6 py-2.5 text-xs font-medium text-[#F8F5EF]"
          >
            Return to Lobby
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#2A1E34] via-[#352642] to-[#23192D] text-[#F8F5EF] pt-10 pb-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={() => navigateToRoom('lobby')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E6C587] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Lobby</span>
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#E6C587]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Seventh Room Unlocked</span>
          </span>
        </div>

        <header className="text-center">
          <div className="mx-auto flex justify-center">
            <SunflowerIllustration className="h-16 w-16" />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.26em] text-[#E6C587]">
            A Quiet Surprise
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-medium text-[#F8F5EF]">
            {content.secretRoom.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-editorial text-xl italic text-[#E3D4F4]">
            {content.secretRoom.headline}
          </p>
        </header>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-2xl border border-[#C6A36A]/55 bg-[#F8F5EF] p-7 sm:p-10 text-[#30243A] shadow-2xl">
          <div className="md:col-span-5">
            <div className="champagne-frame overflow-hidden rounded-xl bg-[#FBF8F3] p-2.5">
              <CoupleDoodleSvg
                variant="sunflower"
                className="aspect-[3/4] w-full rounded-lg"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <p className="font-editorial text-xl leading-relaxed text-[#30243A]">
              “{content.secretRoom.message}”
            </p>
            <div className="h-px bg-[#C6A36A]/35" />
            <p className="font-editorial text-base leading-relaxed text-[#49372D]">
              {content.secretRoom.letterBody}
            </p>
            <p className="font-handwriting text-3xl text-[#8065A5]">
              {content.secretRoom.dedication}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};
