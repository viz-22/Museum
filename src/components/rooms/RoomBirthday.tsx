import React, { useState } from 'react';
import { ArrowLeft, Calendar, Flame, Gift, Sparkles } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { computeBirthdayStatus } from '../../utils/museumLogic';
import {
  LavenderSprigSvg,
  SunflowerIllustration,
} from '../ui/BotanicalIllustrations';
import sunflowerImg from '../../assets/images/exhibition_sunflower_bouquet_1795816239513.jpg';

export const RoomBirthday: React.FC = () => {
  const { content, progress, toggleCandlesLit, navigateToRoom } = useMuseum();
  const [surpriseOpen, setSurpriseOpen] = useState(false);

  const status = computeBirthdayStatus(
    new Date(),
    content.birthday.month,
    content.birthday.day,
    content.birthday.alwaysShowCountdown
  );

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-8 pt-10 pb-28">
      <div className="mb-6">
        <button
          type="button"
          onClick={() => navigateToRoom('lobby')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8065A5] hover:text-[#30243A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Lobby</span>
        </button>
      </div>

      {/* Hero Pavilion */}
      <header className="relative overflow-hidden rounded-2xl border border-[#C6A36A]/55 bg-gradient-to-br from-[#EFE6F7] via-[#F8F5EF] to-[#F7EBD5] p-8 sm:p-12 text-center shadow-lg">
        <div className="mx-auto flex items-center justify-center gap-4">
          <LavenderSprigSvg className="h-10 w-10" />
          <SunflowerIllustration className="h-14 w-14" />
          <LavenderSprigSvg className="h-10 w-10" />
        </div>

        <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8065A5]">
          <Calendar className="h-3.5 w-3.5 text-[#C6A36A]" />
          <span>{status.targetDateLabel}</span>
        </p>

        <h1 className="mx-auto mt-3 max-w-3xl font-display text-3xl sm:text-5xl font-medium text-[#30243A] text-balance">
          {content.birthday.title}
        </h1>

        {status.isCountdownRelevant && (
          <div className="mt-6 inline-block rounded-xl border border-[#C6A36A]/50 bg-white/85 px-6 py-3">
            {status.isBirthdayToday ? (
              <p className="font-editorial text-lg text-[#8065A5]">
                Happy Birthday, Raya — today is your day.
              </p>
            ) : (
              <p className="text-sm text-[#30243A] tabular-nums">
                <span className="font-editorial text-2xl text-[#8065A5] mr-1.5">
                  {status.daysUntil}
                </span>
                <span>
                  {status.daysUntil === 1 ? 'day' : 'days'} until {status.targetDateLabel}
                </span>
              </p>
            )}
          </div>
        )}
      </header>

      {/* Interactive Birthday Cake + Bouquet Grid */}
      <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Interactive Birthday Cake with Animated Candles */}
        <div className="lg:col-span-6 rounded-2xl border border-[#C6A36A]/45 bg-[#30243A] p-8 text-center text-[#F8F5EF] flex flex-col items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E6C587]">
              Celebration Table
            </p>
            <h2 className="mt-1 font-display text-3xl text-[#F8F5EF]">
              Light the Birthday Candles
            </h2>
          </div>

          {/* Illustrated Layered Lavender & Gold Cake */}
          <div className="my-8 flex flex-col items-center">
            <div className="flex items-end gap-5 mb-1">
              {[0, 1, 2].map((c) => (
                <div key={c} className="flex flex-col items-center">
                  <div
                    className={`h-5 w-3 rounded-full transition-all duration-500 ${
                      progress.candlesLit
                        ? 'bg-gradient-to-t from-[#E59D2C] to-[#FFF2B2] animate-candle shadow-[0_0_18px_rgba(245,190,90,0.9)] opacity-100'
                        : 'opacity-15 bg-[#C6A36A]'
                    }`}
                  />
                  <div className="h-9 w-2 rounded-t bg-[#F8F5EF] border border-[#C6A36A]/50" />
                </div>
              ))}
            </div>
            {/* Top Tier */}
            <div className="h-12 w-36 rounded-t-xl border border-[#C6A36A]/60 bg-gradient-to-b from-[#DFCDF0] to-[#B69AD6] shadow-inner" />
            {/* Bottom Tier */}
            <div className="h-16 w-52 rounded-t-xl border border-[#C6A36A]/60 bg-gradient-to-b from-[#F8F5EF] to-[#E6DCCD] flex items-center justify-center">
              <span className="font-handwriting text-xl text-[#8065A5]">
                January 20
              </span>
            </div>
            {/* Gold Stand */}
            <div className="h-2.5 w-60 rounded-full bg-[#C6A36A]" />
          </div>

          <button
            type="button"
            onClick={toggleCandlesLit}
            className="inline-flex items-center gap-2 rounded-full bg-[#F8F5EF] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#30243A] hover:bg-[#EFE7D8] transition-colors"
          >
            <Flame className="h-4 w-4 text-[#C6A36A]" />
            <span>
              {progress.candlesLit ? 'Make a Wish & Blow Out' : 'Light the Candles'}
            </span>
          </button>
        </div>

        {/* Digital Sunflower Bouquet */}
        <div className="lg:col-span-6 rounded-2xl border border-[#C6A36A]/45 bg-white/90 p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8065A5]">
              Digital Bouquet
            </p>
            <h2 className="mt-1 font-display text-3xl text-[#30243A]">
              Sunflowers &amp; Lavender for You
            </h2>
            <div className="mt-5 overflow-hidden rounded-xl border border-[#C6A36A]/40">
              <img
                src={sunflowerImg}
                alt="Bouquet of sunflowers and lavender in an ivory porcelain vase"
                className="h-64 w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-xs text-[#65566E]">
              A perennial bouquet—always in bloom whenever you visit.
            </p>
            <button
              type="button"
              onClick={() => setSurpriseOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#8065A5] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#6E5393] transition-colors shrink-0"
            >
              <Gift className="h-3.5 w-3.5" />
              <span>Birthday Surprise</span>
            </button>
          </div>
        </div>
      </section>

      {/* Birthday Letter */}
      <section className="mt-12 rounded-2xl border border-[#C6A36A]/50 bg-[#FBF8F2] p-8 sm:p-12 shadow-sm">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#8065A5]">
            Birthday Note
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#30243A]">
            {content.birthday.letterTitle}
          </h2>
          <p className="mt-6 font-editorial text-lg leading-relaxed text-[#49372D]">
            {content.birthday.letterBody}
          </p>
          <p className="mt-6 font-handwriting text-3xl text-[#8065A5]">
            With all my affection.
          </p>
        </div>
      </section>

      {/* Surprise Message Modal */}
      {surpriseOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Birthday Surprise Message"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30243A]/65 p-4"
          onClick={() => setSurpriseOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#C6A36A]/65 bg-[#F8F5EF] p-8 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C6A36A]/20 text-[#8065A5]">
              <Sparkles className="h-6 w-6 text-[#C6A36A]" />
            </div>
            <h3 className="mt-4 font-display text-3xl text-[#30243A]">
              January 20
            </h3>
            <p className="mt-4 font-editorial text-lg leading-relaxed text-[#49372D]">
              “{content.birthday.surpriseMessage}”
            </p>
            <button
              type="button"
              onClick={() => setSurpriseOpen(false)}
              className="mt-7 rounded-full bg-[#30243A] px-6 py-2.5 text-xs font-medium text-[#F8F5EF]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
