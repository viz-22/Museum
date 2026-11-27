import React, { useState } from 'react';
import { ArrowLeft, Maximize2, Plus, X } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { PortraitItem } from '../../types/museum';
import { LavenderSprigSvg } from '../ui/BotanicalIllustrations';
import {
  CoupleDoodleSvg,
  pickCoupleDoodleVariant,
} from '../ui/CharacterDoodles';

export const Room02Smile: React.FC = () => {
  const { content, updateContent, navigateToRoom } = useMuseum();

  const [dedicationOpen, setDedicationOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleAddDoodleFrame = () => {
    const newSlot: PortraitItem = {
      id: `portrait-${Date.now()}`,
      title: 'Little Sketchbook Moment',
      caption: 'Two little doodles sharing a quiet smile together.',
      date: '',
      frameStyle: 'gold',
    };
    updateContent((prev) => ({
      ...prev,
      portraits: [...prev.portraits, newSlot],
    }));
  };

  const lightboxPortrait =
    lightboxIndex !== null ? content.portraits[lightboxIndex] : null;

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-8 pt-10 pb-28">
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => navigateToRoom('lobby')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8065A5] hover:text-[#30243A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Lobby</span>
        </button>

        <button
          type="button"
          onClick={handleAddDoodleFrame}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A36A]/60 bg-white/80 px-4 py-1.5 text-xs font-medium text-[#30243A] hover:border-[#8065A5]"
        >
          <Plus className="h-3.5 w-3.5 text-[#8065A5]" />
          <span>Add Sketch Frame</span>
        </button>
      </div>

      <header className="border-b border-[#49372D]/12 pb-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[#8065A5]">
          {content.exhibitionTitles.room02Subtitle}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#30243A]">
          {content.exhibitionTitles.room02Title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#65566E] leading-relaxed">
          An illustrated sketchbook gallery of two little doodle characters—capturing the warmth, laughter, and quiet charm of your smile.
        </p>
      </header>

      {/* Central Featured Artwork */}
      <section className="mt-10">
        <button
          type="button"
          onClick={() => setDedicationOpen(true)}
          className="w-full rounded-2xl border border-[#C6A36A]/55 bg-gradient-to-br from-[#F4ECFA] via-[#F8F5EF] to-[#F6EBD8] p-8 sm:p-12 text-center shadow-sm hover:shadow-md transition-all"
        >
          <div className="mx-auto flex justify-center">
            <LavenderSprigSvg className="h-10 w-10" />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[#8065A5]">
            Central Featured Installation · Click to Reveal Dedication
          </p>
          <blockquote className="mx-auto mt-4 max-w-3xl font-display text-3xl sm:text-4xl lg:text-5xl italic font-medium text-[#30243A] text-balance leading-snug">
            “{content.featuredSmileQuote}”
          </blockquote>
        </button>
      </section>

      {/* Illustrated Doodle Portrait Gallery */}
      <section className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {content.portraits.map((portrait, index) => {
          const isPolaroid = portrait.frameStyle === 'polaroid';
          const isArch = portrait.frameStyle === 'arch';
          const variant = pickCoupleDoodleVariant(index);

          return (
            <article
              key={portrait.id}
              className={`flex flex-col justify-between transition-all ${
                isPolaroid
                  ? 'rounded-md bg-white p-4 pb-6 shadow-md border border-[#49372D]/10 rotate-[-0.6deg] hover:rotate-0'
                  : 'champagne-frame rounded-xl bg-[#FBF8F3] p-4'
              }`}
            >
              <div>
                <div
                  className={`relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-br from-[#EFE8F6] via-[#F8F5EF] to-[#EFE5D5] border border-[#C6A36A]/30 ${
                    isArch ? 'rounded-t-full rounded-b-md' : 'rounded-md'
                  }`}
                >
                  <CoupleDoodleSvg variant={variant} className="h-full w-full" />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View ${portrait.title} full screen`}
                    className="absolute right-3 top-3 rounded-full bg-[#30243A]/75 p-2 text-white hover:bg-[#30243A] transition-colors"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-editorial text-lg font-medium text-[#30243A]">
                      {portrait.title}
                    </h2>
                    {portrait.date && (
                      <span className="text-xs text-[#8065A5]">{portrait.date}</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#65566E] leading-relaxed">
                    {portrait.caption}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Featured Dedication Modal */}
      {dedicationOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Smile Dedication"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30243A]/65 p-4"
          onClick={() => setDedicationOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#C6A36A]/55 bg-[#F8F5EF] p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#8065A5]">
              Personal Dedication
            </p>
            <h3 className="mt-3 font-display text-3xl italic text-[#30243A]">
              “{content.featuredSmileQuote}”
            </h3>
            <p className="mt-5 font-editorial text-base leading-relaxed text-[#49372D]">
              {content.featuredSmileDedication}
            </p>
            <button
              type="button"
              onClick={() => setDedicationOpen(false)}
              className="mt-7 rounded-full bg-[#30243A] px-6 py-2.5 text-xs font-medium text-[#F8F5EF] hover:bg-[#49372D]"
            >
              Close Dedication
            </button>
          </div>
        </div>
      )}

      {/* Fullscreen Sketch Lightbox */}
      {lightboxPortrait && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPortrait.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1A1320]/92 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close full-screen viewer"
            className="absolute right-6 top-6 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="w-full max-w-sm overflow-hidden rounded-xl border border-[#C6A36A]/50 bg-[#FBF8F3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <CoupleDoodleSvg
              variant={pickCoupleDoodleVariant(lightboxIndex)}
              className="aspect-[3/4] w-full"
            />
          </div>
          <div className="mt-4 text-center text-[#F8F5EF]">
            <h3 className="font-editorial text-xl">{lightboxPortrait.title}</h3>
            <p className="mt-1 text-sm text-[#E3D4F4]">{lightboxPortrait.caption}</p>
          </div>
        </div>
      )}
    </main>
  );
};
