import React, { useState } from 'react';
import { ArrowLeft, Check, Eye, X } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { AdoreArtwork } from '../../types/museum';
import { ArtworkCompositionSvg } from '../ui/BotanicalIllustrations';

export const Room01Adore: React.FC = () => {
  const {
    content,
    progress,
    navigateToRoom,
    markArtworkDiscovered,
    resolveMediaUrl,
  } = useMuseum();

  const [selected, setSelected] = useState<AdoreArtwork | null>(null);

  const handleOpenArtwork = (art: AdoreArtwork) => {
    setSelected(art);
    markArtworkDiscovered(art.id);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-8 pt-10 pb-28">
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => navigateToRoom('lobby')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8065A5] hover:text-[#30243A] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Lobby</span>
        </button>
        <span className="text-xs text-[#65566E] tabular-nums">
          Discovered {progress.discoveredArtworks.length} / {content.adoreArtworks.length}
        </span>
      </div>

      <header className="border-b border-[#49372D]/12 pb-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[#8065A5]">
          {content.exhibitionTitles.room01Subtitle}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#30243A] text-balance">
          {content.exhibitionTitles.room01Title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#65566E] leading-relaxed">
          Each framed work holds a small reflection on the grace, warmth, and individuality you carry naturally. Select any frame to step closer.
        </p>
      </header>

      {/* Gallery Wall Grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {content.adoreArtworks.map((art, index) => {
          const isSeen = progress.discoveredArtworks.includes(art.id);
          const customImage = resolveMediaUrl(art.imageId);
          return (
            <button
              key={art.id}
              type="button"
              onClick={() => handleOpenArtwork(art)}
              className="group relative flex flex-col text-left transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-[#8065A5]"
            >
              {/* Subtle gallery spotlight cone */}
              <div
                aria-hidden="true"
                className="mx-auto mb-2 h-1 w-24 rounded-full bg-[#C6A36A]/35 group-hover:w-36 group-hover:bg-[#C6A36A]/70 transition-all duration-300"
              />

              <div className="champagne-frame relative w-full overflow-hidden rounded-lg bg-[#FBF8F3] p-4">
                <div className="aspect-[4/5] w-full overflow-hidden rounded border border-[#C6A36A]/25 bg-[#F8F5EF]">
                  {customImage ? (
                    <img
                      src={customImage}
                      alt={art.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <ArtworkCompositionSvg motif={art.motif} accent={art.accentColor} />
                  )}
                </div>

                {/* Plaque beneath canvas */}
                <div className="mt-4 flex items-start justify-between gap-2 px-1">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#8065A5]">
                      Plate {String(index + 1).padStart(2, '0')} · {art.medium}
                    </p>
                    <h2 className="mt-1 font-editorial text-lg font-medium text-[#30243A] group-hover:text-[#8065A5] transition-colors">
                      {art.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#65566E] line-clamp-2">
                      {art.description}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                      isSeen
                        ? 'bg-[#8065A5]/15 text-[#8065A5]'
                        : 'bg-[#F1ECE3] text-[#65566E]'
                    }`}
                  >
                    {isSeen ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Artwork Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30243A]/65 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C6A36A]/55 bg-[#F8F5EF] shadow-2xl grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#EFE9DF] p-6 flex items-center justify-center">
              <div className="champagne-frame aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded bg-[#FBF8F3] p-2">
                {resolveMediaUrl(selected.imageId) ? (
                  <img
                    src={resolveMediaUrl(selected.imageId)}
                    alt={selected.title}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <ArtworkCompositionSvg
                    motif={selected.motif}
                    accent={selected.accentColor}
                  />
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8065A5]">
                    {selected.medium}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close artwork detail"
                    className="rounded-lg p-1.5 text-[#65566E] hover:bg-[#30243A]/8"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-2 font-display text-3xl font-medium text-[#30243A]">
                  {selected.title}
                </h3>
                <p className="mt-2 text-xs italic text-[#65566E]">
                  {selected.description}
                </p>

                <div className="my-5 h-px bg-[#C6A36A]/35" />

                <p className="font-editorial text-base leading-relaxed text-[#49372D]">
                  {selected.personalMessage}
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-[#C6A36A]/60 px-5 py-2 text-xs font-medium text-[#30243A] hover:bg-[#30243A] hover:text-[#F8F5EF] transition-colors"
                >
                  Return to Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
