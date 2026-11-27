import React, { useState } from 'react';
import { ArrowRight, SkipForward } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { Entrance3DScene } from '../three/Entrance3DScene';
import { SunflowerIllustration } from '../ui/BotanicalIllustrations';

export const EntranceScreen: React.FC = () => {
  const {
    content,
    navigateToRoom,
    markIntroSeen,
    prefersReducedMotion,
  } = useMuseum();

  const [phase, setPhase] = useState<'facade' | 'opening' | 'welcome'>('facade');

  const handleEnter = () => {
    setPhase('opening');
    window.setTimeout(
      () => {
        setPhase('welcome');
      },
      prefersReducedMotion ? 200 : 1400
    );
  };

  const handleProceedToLobby = () => {
    markIntroSeen();
    navigateToRoom('lobby');
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#281E32] text-[#F8F5EF]">
      {/* 3D European Museum Facade */}
      <Entrance3DScene
        doorsOpening={phase !== 'facade'}
        simplifiedMode={content.simplified3DMode}
        reducedMotion={prefersReducedMotion}
      />

      {/* Measured contrast scrim (solid gradient, zero backdrop-blur over WebGL) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            phase === 'welcome'
              ? 'radial-gradient(circle at center, rgba(48,36,58,0.64) 0%, rgba(28,20,36,0.88) 100%)'
              : 'linear-gradient(180deg, rgba(28,20,36,0.34) 0%, rgba(28,20,36,0.06) 40%, rgba(28,20,36,0.78) 100%)',
        }}
      />

      {/* Top Skip Option for Returning Visitors */}
      <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6">
        <p className="text-xs tracking-[0.22em] uppercase text-[#F8F5EF]/80">
          {content.openingDedication}
        </p>
        <button
          type="button"
          onClick={handleProceedToLobby}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F5EF]/25 bg-[#30243A]/75 px-4 py-1.5 text-xs text-[#F8F5EF] hover:border-[#C6A36A] transition-colors whitespace-nowrap"
        >
          <span>Skip Intro</span>
          <SkipForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main Opening Typography */}
      {phase !== 'welcome' && (
        <div className="relative z-10 flex min-h-[calc(100vh-5rem)] flex-col items-center justify-end pb-16 sm:pb-20 px-6 text-center">
          <div className="max-w-3xl [text-shadow:0_2px_16px_rgba(24,16,32,0.8)]">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#F5DFA8]">
              Private Exhibition
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[0.04em] text-[#F8F5EF] text-balance">
              {content.museumName}
            </h1>
            <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#EADCF8]">
              “{content.mainTagline}”
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#F8F5EF]/90 max-w-xl mx-auto leading-relaxed">
              {content.entranceSubline}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleEnter}
                disabled={phase === 'opening'}
                className="inline-flex items-center gap-3 rounded-full border border-[#C6A36A] bg-[#F8F5EF] px-8 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#30243A] shadow-xl hover:bg-[#EFE7D8] transition-all disabled:opacity-75 whitespace-nowrap"
              >
                <span>
                  {phase === 'opening' ? 'Opening the Doors...' : 'ENTER HER WORLD'}
                </span>
                <ArrowRight className="h-4 w-4 text-[#8065A5]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Welcome Message After Doors Open */}
      {phase === 'welcome' && (
        <div className="relative z-10 flex min-h-[calc(100vh-5rem)] items-center justify-center px-6">
          <div className="max-w-xl rounded-2xl border border-[#C6A36A]/55 bg-[#F8F5EF] p-8 sm:p-11 text-center text-[#30243A] shadow-2xl">
            <div className="mx-auto flex justify-center">
              <SunflowerIllustration className="h-14 w-14" />
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium text-[#30243A]">
              {content.welcomeHeading}
            </h2>
            <p className="mt-5 font-editorial text-lg leading-relaxed text-[#49372D]">
              {content.welcomeBody}
            </p>
            <p className="mt-4 text-xs italic text-[#65566E]">
              “{content.altIntroLine}”
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={handleProceedToLobby}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#30243A] px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F5EF] hover:bg-[#49372D] transition-colors"
              >
                <span>Step Into the Rotunda</span>
                <ArrowRight className="h-4 w-4 text-[#C6A36A]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
