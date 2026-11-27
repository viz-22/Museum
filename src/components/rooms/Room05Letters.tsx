import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, MailOpen, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useMuseum } from '../../utils/MuseumContext';
import { LetterItem } from '../../types/museum';
import {
  LavenderSprigSvg,
  SunflowerIllustration,
  WaxSealSvg,
} from '../ui/BotanicalIllustrations';

export const Room05Letters: React.FC = () => {
  const {
    content,
    progress,
    navigateToRoom,
    markLetterOpened,
    prefersReducedMotion,
  } = useMuseum();

  const [activeEnvelope, setActiveEnvelope] = useState<LetterItem | null>(null);
  const [sealBroken, setSealBroken] = useState(false);
  const [featuredOpen, setFeaturedOpen] = useState(false);
  const [revealedParagraphs, setRevealedParagraphs] = useState(0);

  const handleOpenEnvelope = (letter: LetterItem) => {
    setActiveEnvelope(letter);
    setSealBroken(false);
    markLetterOpened(letter.id);
    window.setTimeout(
      () => {
        setSealBroken(true);
      },
      prefersReducedMotion ? 50 : 350
    );
  };

  const handleOpenFeatured = () => {
    setFeaturedOpen(true);
    markLetterOpened('featured-what-raya-means');
    setRevealedParagraphs(prefersReducedMotion ? content.featuredLetterParagraphs.length : 1);
  };

  useEffect(() => {
    if (!featuredOpen || prefersReducedMotion) return;
    if (revealedParagraphs >= content.featuredLetterParagraphs.length) return;
    const timer = window.setTimeout(() => {
      setRevealedParagraphs((n) => n + 1);
    }, 340);
    return () => window.clearTimeout(timer);
  }, [
    featuredOpen,
    revealedParagraphs,
    content.featuredLetterParagraphs.length,
    prefersReducedMotion,
  ]);

  return (
    <main className="min-h-screen bg-[#352620] text-[#F8F5EF] pt-10 pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => navigateToRoom('lobby')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E6C587] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Lobby</span>
          </button>
          <span className="text-xs text-[#E3D4F4] tabular-nums">
            Opened {progress.openedLetters.length} / {content.letters.length + 1}
          </span>
        </div>

        {/* Walnut Literary Study Header with Warm Candlelight */}
        <header className="relative overflow-hidden rounded-2xl border border-[#C6A36A]/35 bg-gradient-to-br from-[#49372D] via-[#3A2B24] to-[#2B1F28] p-8 sm:p-12 shadow-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#C6A36A]/14 blur-2xl"
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#E6C587]">
                {content.exhibitionTitles.room05Subtitle}
              </p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#F8F5EF]">
                {content.exhibitionTitles.room05Title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#E8DFD3] leading-relaxed">
                A dark walnut desk, warm lamp glow, lavender sprigs, and cream parchment envelopes sealed for moments when you feel like reading something sincere.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Subtle animated candle */}
              <div className="flex flex-col items-center" aria-hidden="true">
                <div className="h-4 w-2.5 rounded-full bg-gradient-to-t from-[#E59D2C] to-[#FFF2B2] animate-candle shadow-[0_0_16px_rgba(245,190,90,0.8)]" />
                <div className="h-8 w-4 rounded-b bg-[#F8F5EF] border border-[#C6A36A]/30" />
              </div>
              <LavenderSprigSvg className="h-12 w-12" />
            </div>
          </div>
        </header>

        {/* Featured Personal Letter Card */}
        <section className="mt-10">
          <div className="rounded-2xl border border-[#C6A36A]/60 bg-[#F8F5EF] p-7 sm:p-10 text-[#30243A] shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <SunflowerIllustration className="h-14 w-14 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8065A5]">
                    Featured Personal Letter
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#30243A]">
                    {content.featuredLetterTitle}
                  </h2>
                  <p className="mt-2 text-sm text-[#65566E] max-w-xl leading-relaxed">
                    Written from a place of genuine care, warmth, and complete respect for who you are.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleOpenFeatured}
                className="inline-flex items-center gap-2.5 self-start md:self-center rounded-full bg-[#30243A] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F5EF] hover:bg-[#49372D] transition-colors shrink-0"
              >
                <BookOpen className="h-4 w-4 text-[#C6A36A]" />
                <span>Read Letter</span>
              </button>
            </div>
          </div>
        </section>

        {/* Interactive Wax-Seal Envelopes Desk */}
        <section className="mt-12">
          <h2 className="font-display text-2xl sm:text-3xl text-[#F8F5EF] mb-6">
            Letters on the Writing Desk
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.letters.map((letter) => {
              const isOpened = progress.openedLetters.includes(letter.id);
              return (
                <button
                  key={letter.id}
                  type="button"
                  onClick={() => handleOpenEnvelope(letter)}
                  className="group relative flex flex-col justify-between rounded-xl border border-[#C6A36A]/45 bg-[#F5EFE4] p-6 text-left text-[#30243A] shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  {/* Envelope flap lines */}
                  <div
                    aria-hidden="true"
                    className="mb-4 flex items-center justify-between border-b border-[#C6A36A]/35 pb-3"
                  >
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#8065A5]">
                      {isOpened ? 'Read' : 'Sealed'}
                    </span>
                    <WaxSealSvg
                      color={letter.waxColor}
                      broken={isOpened}
                      className="h-10 w-10 transition-transform group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <h3 className="font-editorial text-xl font-medium text-[#30243A] group-hover:text-[#8065A5] transition-colors">
                      {letter.title}
                    </h3>
                    <p className="mt-2 text-xs italic text-[#65566E]">
                      {letter.promptLabel}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#49372D]">
                    <MailOpen className="h-3.5 w-3.5 text-[#C6A36A]" />
                    <span>Break Wax Seal &amp; Unfold</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Unfolded Envelope Modal */}
      {activeEnvelope && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEnvelope.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1419]/80 p-4"
          onClick={() => setActiveEnvelope(null)}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#C6A36A]/65 bg-[#FBF8F1] p-7 sm:p-10 text-[#30243A] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#C6A36A]/30 pb-4">
              <div className="flex items-center gap-3">
                <WaxSealSvg
                  color={activeEnvelope.waxColor}
                  broken={sealBroken}
                  className="h-11 w-11 shrink-0"
                />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8065A5]">
                    {sealBroken ? 'Wax Seal Unfolded' : 'Opening Envelope...'}
                  </p>
                  <h3 className="font-editorial text-2xl font-medium text-[#30243A]">
                    {activeEnvelope.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveEnvelope(null)}
                aria-label="Close letter"
                className="rounded-lg p-1.5 text-[#65566E] hover:bg-[#30243A]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5 font-editorial text-base sm:text-lg leading-relaxed text-[#49372D]">
              <p className="italic">{activeEnvelope.salutation}</p>
              {activeEnvelope.bodyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p className="pt-3 font-handwriting text-2xl text-[#8065A5]">
                {activeEnvelope.signature}
              </p>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveEnvelope(null)}
                className="rounded-full border border-[#C6A36A]/60 px-5 py-2 text-xs font-medium text-[#30243A] hover:bg-[#30243A] hover:text-[#F8F5EF] transition-colors"
              >
                Fold &amp; Return to Desk
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Featured Editorial Letter Modal ("WHAT RAYA MEANS TO ME") */}
      {featuredOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={content.featuredLetterTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1419]/85 p-4"
          onClick={() => setFeaturedOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#C6A36A]/70 bg-[#FBF8F2] p-7 sm:p-12 text-[#30243A] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#C6A36A]/35 pb-6">
              <div className="flex items-center gap-4">
                <SunflowerIllustration className="h-14 w-14 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#8065A5]">
                    Featured Personal Letter
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#30243A]">
                    {content.featuredLetterTitle}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFeaturedOpen(false)}
                aria-label="Close featured letter"
                className="rounded-lg p-1.5 text-[#65566E] hover:bg-[#30243A]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-7 max-w-prose space-y-5 font-editorial text-base sm:text-[17px] leading-[1.85] text-[#3F2E25]">
              {content.featuredLetterParagraphs.map((paragraph, index) => {
                const visible = index < revealedParagraphs;
                return (
                  <p
                    key={index}
                    className={`transition-opacity duration-500 ${
                      visible ? 'opacity-100' : 'opacity-15'
                    }`}
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C6A36A]/30 pt-6">
              <p className="font-handwriting text-3xl text-[#8065A5]">
                {content.featuredLetterSignature}
              </p>

              <div className="flex items-center gap-3">
                {revealedParagraphs < content.featuredLetterParagraphs.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedParagraphs(content.featuredLetterParagraphs.length)
                    }
                    className="text-xs text-[#8065A5] underline underline-offset-4"
                  >
                    Show Full Letter
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setFeaturedOpen(false)}
                  className="rounded-full bg-[#30243A] px-6 py-2.5 text-xs font-medium text-[#F8F5EF] hover:bg-[#49372D]"
                >
                  Close Letter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
