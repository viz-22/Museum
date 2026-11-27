import React, { useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { Irreplaceable3DScene } from '../three/Irreplaceable3DScene';

export const Room06Irreplaceable: React.FC = () => {
  const { content, navigateToRoom, prefersReducedMotion } = useMuseum();
  const [revealStep, setRevealStep] = useState(1);

  return (
    <main className="min-h-screen bg-[#24192E] text-[#F8F5EF] pt-10 pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => navigateToRoom('lobby')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E6C587] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Lobby</span>
          </button>
          <span className="text-xs uppercase tracking-[0.2em] text-[#B69AD6]">
            {content.exhibitionTitles.room06Subtitle}
          </span>
        </div>

        {/* 3D Midnight Plum Sculpture Sanctuary */}
        <section className="relative overflow-hidden rounded-2xl border border-[#C6A36A]/45 bg-[#24192E] shadow-2xl">
          <div className="h-[340px] sm:h-[420px] w-full">
            <Irreplaceable3DScene
              simplifiedMode={content.simplified3DMode}
              reducedMotion={prefersReducedMotion}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-10 text-center"
            style={{
              background:
                'linear-gradient(180deg, rgba(36,25,46,0) 0%, rgba(36,25,46,0.92) 70%)',
            }}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#C6A36A]">
              {content.exhibitionTitles.room06Title}
            </p>
            <h1 className="mx-auto mt-2 max-w-3xl font-display text-3xl sm:text-5xl font-medium text-[#F8F5EF] text-balance">
              “{content.irreplaceableHeadline}”
            </h1>
          </div>
        </section>

        {/* Staged Emotional Centrepiece */}
        <section className="mx-auto mt-12 max-w-3xl rounded-2xl border border-[#C6A36A]/35 bg-[#30243A] p-8 sm:p-12 text-center shadow-xl">
          <p className="font-editorial text-2xl sm:text-3xl leading-relaxed text-[#F8F5EF]">
            “{content.irreplaceableCentral}”
          </p>

          {revealStep >= 2 && (
            <p className="mt-7 font-editorial text-xl leading-relaxed text-[#E3D4F4]">
              “{content.irreplaceableReveal}”
            </p>
          )}

          {revealStep >= 3 && (
            <p className="mt-7 font-display text-3xl italic text-[#E6C587]">
              {content.irreplaceableClosing}
            </p>
          )}

          {revealStep < 3 && (
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setRevealStep((s) => s + 1)}
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A36A] bg-[#F8F5EF] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#30243A] hover:bg-[#EFE7D8] transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#8065A5]" />
                <span>Continue Reading</span>
              </button>
            </div>
          )}
        </section>

        {/* Interactive Dedications Collection */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.dedications.map((ded) => (
            <article
              key={ded.id}
              className="rounded-2xl border border-[#B69AD6]/25 bg-[#30243A]/75 p-6 text-left"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A36A]">
                {ded.attribution}
              </p>
              <p className="mt-3 font-editorial text-base leading-relaxed text-[#F8F5EF]/90">
                “{ded.quote}”
              </p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
};
