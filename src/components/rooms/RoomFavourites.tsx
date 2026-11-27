import React, { useState } from 'react';
import { ArrowLeft, Car, Coffee, Edit3, Flower2, Gem, Sparkles, Utensils } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import {
  Botanical3DGardenCanvas,
  RangeRover3DCanvas,
} from '../three/Favourites3DShowcase';
import lavenderImg from '../../assets/images/exhibition_lavender_fields_1795816239653.jpg';
import chaiImg from '../../assets/images/exhibition_elaichi_chai_1795816240520.jpg';
import pastaImg from '../../assets/images/exhibition_pasta_table_1795816240750.jpg';
import sunflowerImg from '../../assets/images/exhibition_sunflower_bouquet_1795816239513.jpg';
import heelsImg from '../../assets/images/exhibition_luxury_heels_1795816241035.jpg';
import donutsImg from '../../assets/images/exhibition_pastel_donuts_1795816242017.jpg';

export const RoomFavourites: React.FC = () => {
  const { content, updateContent, navigateToRoom, prefersReducedMotion } =
    useMuseum();

  const [selectedLavenderIdx, setSelectedLavenderIdx] = useState(0);
  const [selectedSunflowerIdx, setSelectedSunflowerIdx] = useState(0);
  const [selectedPastaIdx, setSelectedPastaIdx] = useState(0);
  const [selectedDonutIdx, setSelectedDonutIdx] = useState(0);
  const [editingRover, setEditingRover] = useState(false);
  const [roverDraft, setRoverDraft] = useState(
    content.favourites.rangeRoverDedication
  );

  const saveRoverDedication = () => {
    if (!roverDraft.trim()) return;
    updateContent((prev) => ({
      ...prev,
      favourites: {
        ...prev.favourites,
        rangeRoverDedication: roverDraft.trim(),
      },
    }));
    setEditingRover(false);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-8 pt-10 pb-28">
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

      <header className="border-b border-[#49372D]/12 pb-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[#8065A5]">
          Curated Installations · The Little Things That Make You, You
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#30243A]">
          {content.exhibitionTitles.favouritesTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#65566E] leading-relaxed">
          Seven interactive installations inspired by the colours, flavours, dreams, and small joys that belong effortlessly to you.
        </p>
      </header>

      <div className="mt-12 space-y-16">
        {/* 01 — RANGE ROVER 3D SHOWROOM */}
        <section className="overflow-hidden rounded-2xl border border-[#C6A36A]/45 bg-[#1B1422] text-[#F8F5EF] shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 h-[320px] sm:h-[390px] relative">
              <RangeRover3DCanvas
                simplifiedMode={content.simplified3DMode}
                reducedMotion={prefersReducedMotion}
              />
              <span className="pointer-events-none absolute bottom-3 left-4 text-[11px] uppercase tracking-wider text-[#E3D4F4]/75">
                Drag to orbit 360° · Scroll to zoom
              </span>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 bg-gradient-to-b from-[#23192D] to-[#1B1422]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#C6A36A]">
                    <Car className="h-4 w-4" />
                    <span>01 · Dream Drive</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setRoverDraft(content.favourites.rangeRoverDedication);
                      setEditingRover((v) => !v);
                    }}
                    aria-label="Edit Range Rover dedication"
                    className="rounded-lg p-1.5 text-[#E3D4F4] hover:bg-white/10"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>

                <h2 className="mt-3 font-display text-3xl font-medium text-[#F8F5EF]">
                  Range Rover
                </h2>
                <p className="mt-3 font-editorial text-lg italic text-[#E6C587]">
                  “{content.favourites.rangeRoverCaption}”
                </p>

                {editingRover ? (
                  <div className="mt-4 space-y-2.5">
                    <textarea
                      rows={3}
                      value={roverDraft}
                      onChange={(e) => setRoverDraft(e.target.value)}
                      className="w-full rounded-xl border border-[#C6A36A]/40 bg-[#30243A] p-3 text-sm text-[#F8F5EF]"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={saveRoverDedication}
                        className="rounded-full bg-[#C6A36A] px-4 py-1.5 text-xs font-medium text-[#1B1422]"
                      >
                        Save Note
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingRover(false)}
                        className="rounded-full border border-white/20 px-4 py-1.5 text-xs text-[#E3D4F4]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-[#E3D4F4]/90">
                    {content.favourites.rangeRoverDedication}
                  </p>
                )}
              </div>

              <p className="mt-6 text-[11px] text-[#B69AD6]/75">
                Custom museum sculptural tribute · No official marque affiliation implied.
              </p>
            </div>
          </div>
        </section>

        {/* 02 — LAVENDER GARDEN */}
        <section className="overflow-hidden rounded-2xl border border-[#C6A36A]/40 bg-[#2B2038] text-[#F8F5EF] shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#B69AD6]">
                  02 · Her Signature Colour
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium">
                  The Lavender Conservatory
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E3D4F4]">
                  Click any 3D lavender urn in the garden—or select a bloom below—to reveal a note inspired by your favourite shade.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {content.favourites.lavenderMessages.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedLavenderIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                        selectedLavenderIdx === idx
                          ? 'bg-[#B69AD6] text-[#2B2038] font-medium'
                          : 'border border-[#B69AD6]/40 text-[#E3D4F4] hover:border-[#B69AD6]'
                      }`}
                    >
                      Bloom {idx + 1}
                    </button>
                  ))}
                </div>

                <blockquote className="mt-5 rounded-xl border border-[#B69AD6]/30 bg-[#362945] p-5 font-editorial italic text-base text-[#F8F5EF]">
                  “{content.favourites.lavenderMessages[selectedLavenderIdx] || content.favourites.lavenderMessages[0]}”
                </blockquote>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-[#C6A36A]/35">
                <img
                  src={lavenderImg}
                  alt="Parisian botanical lavender conservatory at golden hour"
                  className="h-36 w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-6 h-[320px] lg:h-auto min-h-[320px]">
              <Botanical3DGardenCanvas
                mode="lavender"
                simplifiedMode={content.simplified3DMode}
                reducedMotion={prefersReducedMotion}
                onSelectBloom={(idx) =>
                  setSelectedLavenderIdx(
                    idx % content.favourites.lavenderMessages.length
                  )
                }
              />
            </div>
          </div>
        </section>

        {/* 03 & 04 — ELAICHI CHAI & PASTA DINING */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 03 — Elaichi Chai Corner */}
          <article className="overflow-hidden rounded-2xl border border-[#C6A36A]/40 bg-white/90 shadow-sm flex flex-col">
            <div className="relative h-64 w-full overflow-hidden bg-[#352620]">
              <img
                src={chaiImg}
                alt="Warm ceramic cup of Indian elaichi chai with green cardamom pods and lavender"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Animated rising steam wisps */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 flex gap-3"
              >
                <span className="h-12 w-3 rounded-full bg-white/45 blur-md animate-steam-1" />
                <span className="h-14 w-3.5 rounded-full bg-white/50 blur-md animate-steam-2" />
                <span className="h-10 w-2.5 rounded-full bg-white/40 blur-md animate-steam-3" />
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#8065A5]">
                  <Coffee className="h-3.5 w-3.5 text-[#C6A36A]" />
                  <span>03 · Elaichi Chai Corner</span>
                </span>
                <h2 className="mt-2 font-display text-3xl text-[#30243A]">
                  Cardamom &amp; Warmth
                </h2>
                <p className="mt-2 font-editorial italic text-base text-[#8065A5]">
                  “{content.favourites.chaiCaption}”
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#65566E]">
                  {content.favourites.chaiNote}
                </p>
              </div>
            </div>
          </article>

          {/* 04 — Italian Pasta Table */}
          <article className="overflow-hidden rounded-2xl border border-[#C6A36A]/40 bg-white/90 shadow-sm flex flex-col">
            <div className="h-64 w-full overflow-hidden bg-[#352620]">
              <img
                src={pastaImg}
                alt="Candlelit Italian pasta table with fresh tagliatelle and a single sunflower"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#8065A5]">
                  <Utensils className="h-3.5 w-3.5 text-[#C6A36A]" />
                  <span>04 · Trattoria Table</span>
                </span>
                <h2 className="mt-2 font-display text-3xl text-[#30243A]">
                  Pasta by Candlelight
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#65566E]">
                  {content.favourites.pastaNote}
                </p>

                {/* Interactive Menu Selection */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {content.favourites.pastaDishes.map((dish, idx) => (
                    <button
                      key={dish.name}
                      type="button"
                      onClick={() => setSelectedPastaIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                        selectedPastaIdx === idx
                          ? 'bg-[#30243A] text-[#F8F5EF]'
                          : 'border border-[#49372D]/15 bg-[#F8F5EF] text-[#30243A] hover:border-[#8065A5]'
                      }`}
                    >
                      {dish.name}
                    </button>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-[#C6A36A]/35 bg-[#FBF8F3] p-4">
                  <p className="font-editorial text-sm font-medium text-[#30243A]">
                    {content.favourites.pastaDishes[selectedPastaIdx]?.name}
                  </p>
                  <p className="mt-1 text-xs text-[#65566E]">
                    {content.favourites.pastaDishes[selectedPastaIdx]?.description}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* 05 — 3D SUNFLOWER GARDEN */}
        <section className="overflow-hidden rounded-2xl border border-[#C6A36A]/50 bg-[#F6EFE0] shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 h-[320px] lg:h-auto min-h-[340px]">
              <Botanical3DGardenCanvas
                mode="sunflowers"
                simplifiedMode={content.simplified3DMode}
                reducedMotion={prefersReducedMotion}
                onSelectBloom={(idx) =>
                  setSelectedSunflowerIdx(
                    idx % content.favourites.sunflowerMessages.length
                  )
                }
              />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between bg-[#FBF8F2]">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#8065A5]">
                  <Flower2 className="h-4 w-4 text-[#C6A36A]" />
                  <span>05 · The Recurring Symbol</span>
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#30243A]">
                  Sunflowers &amp; Sunlight
                </h2>
                <p className="mt-3 text-sm text-[#65566E] leading-relaxed">
                  Click any sunflower in the 3D garden—or select a bloom below—to read the message tucked inside its petals.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {content.favourites.sunflowerMessages.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedSunflowerIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                        selectedSunflowerIdx === idx
                          ? 'bg-[#C6A36A] text-[#30243A] font-medium'
                          : 'border border-[#C6A36A]/45 bg-white text-[#49372D] hover:border-[#8065A5]'
                      }`}
                    >
                      Sunflower {idx + 1}
                    </button>
                  ))}
                </div>

                <blockquote className="mt-5 rounded-xl border border-[#C6A36A]/40 bg-white p-5 font-editorial italic text-base text-[#30243A]">
                  “{content.favourites.sunflowerMessages[selectedSunflowerIdx] || content.favourites.sunflowerMessages[0]}”
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-4 rounded-xl border border-[#C6A36A]/30 bg-white/80 p-3">
                <img
                  src={sunflowerImg}
                  alt="Fine art painting of sunflowers and lavender in porcelain vase"
                  className="h-16 w-16 rounded-lg object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <p className="text-xs text-[#65566E] leading-relaxed">
                  Sunflowers appear throughout every gallery of the Museum of Raya as a quiet emblem of warmth.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 06 & 07 — LUXURY FASHION VITRINE & DONUTS OVER BAGELS */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 06 — Jimmy Choo-inspired Glass Vitrine */}
          <article className="overflow-hidden rounded-2xl border border-[#C6A36A]/45 bg-[#2A1F33] text-[#F8F5EF] shadow-xl flex flex-col">
            <div className="h-80 w-full overflow-hidden">
              <img
                src={heelsImg}
                alt="Sculptural champagne-gold evening heels inside an illuminated museum glass vitrine"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#C6A36A]">
                  <Gem className="h-3.5 w-3.5" />
                  <span>06 · Luxury Fashion Vitrine</span>
                </span>
                <h2 className="mt-2 font-display text-3xl text-[#F8F5EF]">
                  Jimmy Choo Inspired Atelier
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E3D4F4]">
                  {content.favourites.fashionNote}
                </p>
              </div>
              <p className="mt-5 text-[11px] text-[#B69AD6]/75">
                Editorial tribute to her love of timeless evening style · No official brand affiliation.
              </p>
            </div>
          </article>

          {/* 07 — Donuts Over Bagels */}
          <article className="overflow-hidden rounded-2xl border border-[#C6A36A]/40 bg-white/90 shadow-sm flex flex-col">
            <div className="h-80 w-full overflow-hidden bg-[#F8F5EF]">
              <img
                src={donutsImg}
                alt="Pastel glazed artisan donuts on a tiered porcelain stand"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#8065A5]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C6A36A]" />
                  <span>07 · Patisserie Counter</span>
                </span>
                <h2 className="mt-2 font-display text-3xl text-[#30243A]">
                  Donuts Over Bagels
                </h2>
                <p className="mt-1 font-editorial italic text-base text-[#8065A5]">
                  “{content.favourites.donutsCaption}”
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {content.favourites.donutsFlavours.map((flavour, idx) => (
                    <button
                      key={flavour.name}
                      type="button"
                      onClick={() => setSelectedDonutIdx(idx)}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                        selectedDonutIdx === idx
                          ? 'bg-[#30243A] text-[#F8F5EF]'
                          : 'border border-[#49372D]/15 bg-[#F8F5EF] text-[#30243A]'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/15"
                        style={{ backgroundColor: flavour.colour }}
                      />
                      <span>{flavour.name}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-[#C6A36A]/35 bg-[#FBF8F3] p-4">
                  <p className="font-editorial text-sm font-medium text-[#30243A]">
                    {content.favourites.donutsFlavours[selectedDonutIdx]?.name}
                  </p>
                  <p className="mt-1 text-xs text-[#65566E]">
                    {content.favourites.donutsFlavours[selectedDonutIdx]?.note}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
};
