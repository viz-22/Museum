import React, { useState } from 'react';
import { ArrowLeft, Edit3, MapPin, X } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { TimelineMilestone } from '../../types/museum';
import { StoryMotifSvg } from '../ui/BotanicalIllustrations';
import challakereImg from '../../assets/images/places/challakere.jpg';
import shimogaImg from '../../assets/images/places/shimoga.jpg';
import conventShimogaImg from '../../assets/images/places/convent_shimoga.jpg';
import sjecMangaloreImg from '../../assets/images/places/sjec_mangalore.jpg';
import infosysCampusImg from '../../assets/images/places/infosys_campus.jpg';

const PLACE_PHOTOS: Record<string, { src: string; credit: string }> = {
  'story-01': {
    src: challakereImg,
    credit: 'Challakere, Chitradurga district, Karnataka',
  },
  'story-02': {
    src: shimogaImg,
    credit: 'Shivamogga (Shimoga), Malnad foothills, Karnataka',
  },
  'story-03': {
    src: conventShimogaImg,
    credit: 'Sacred Heart Convent & Chapel, Shivamogga',
  },
  'story-04': {
    src: sjecMangaloreImg,
    credit: "St. Joseph Engineering College, Vamanjoor, Mangaluru",
  },
  'story-05': {
    src: infosysCampusImg,
    credit: 'Infosys Campus, Karnataka',
  },
};

export const RoomStoryOfYou: React.FC = () => {
  const { content, updateContent, navigateToRoom } = useMuseum();

  const [editing, setEditing] = useState<TimelineMilestone | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateContent((prev) => ({
      ...prev,
      storyMilestones: prev.storyMilestones.map((m) =>
        m.id === editing.id ? editing : m
      ),
    }));
    setEditing(null);
  };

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

      <header className="border-b border-[#49372D]/12 pb-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[#8065A5]">
          Biographical Exhibition · A Tribute to Her Journey
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#30243A]">
          {content.exhibitionTitles.storyTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#65566E] leading-relaxed">
          From the place where your story began to the milestones you built through curiosity and hard work—celebrating every chapter that shaped you.
        </p>
      </header>

      {/* Chronological Timeline */}
      <div className="mt-12 relative space-y-10 before:hidden md:before:block before:absolute before:left-10 before:top-6 before:bottom-6 before:w-px before:bg-[#C6A36A]/45">
        {content.storyMilestones.map((m) => {
          const placePhoto = PLACE_PHOTOS[m.id];
          const showPhoto = Boolean(placePhoto && !failedImages[m.id]);

          return (
            <article key={m.id} className="relative md:pl-24">
              <div
                aria-hidden="true"
                className="hidden md:flex absolute left-[22px] top-7 h-9 w-9 items-center justify-center rounded-full border border-[#C6A36A] bg-[#F8F5EF] font-editorial text-xs font-medium text-[#30243A]"
              >
                {m.number}
              </div>

              <div className="rounded-2xl border border-[#C6A36A]/40 bg-white/90 p-6 sm:p-8 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8065A5]">
                      <MapPin className="h-3.5 w-3.5 text-[#C6A36A]" />
                      <span>Chapter {m.number}</span>
                      {m.date && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{m.date}</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-2 font-display text-3xl font-medium text-[#30243A]">
                      {m.location}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-[#8065A5]">
                      {m.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditing({ ...m })}
                    aria-label={`Edit ${m.location}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#49372D]/15 px-3 py-1.5 text-xs text-[#30243A] hover:border-[#8065A5]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5">
                    {showPhoto && placePhoto ? (
                      <div className="champagne-frame rounded-lg bg-[#FBF8F3] p-2">
                        <img
                          src={placePhoto.src}
                          alt={placePhoto.credit}
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [m.id]: true }))
                          }
                          className="aspect-[4/3] w-full rounded object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <p className="mt-1.5 px-1 text-[11px] text-[#65566E]">
                          {placePhoto.credit}
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center rounded-xl border border-[#C6A36A]/35 bg-[#FBF8F3] p-5 text-center">
                        <StoryMotifSvg motif={m.motif} />
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-7">
                    <blockquote className="font-editorial text-xl italic text-[#30243A]">
                      “{m.caption}”
                    </blockquote>
                    {m.description && (
                      <p className="mt-3 text-sm leading-relaxed text-[#65566E]">
                        {m.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Edit Milestone Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${editing.location}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30243A]/60 p-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#C6A36A]/55 bg-[#F8F5EF] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#49372D]/12 pb-3">
              <h3 className="font-display text-2xl text-[#30243A]">
                Edit Milestone
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close modal"
                className="p-1 text-[#65566E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Date / Years (Optional)
                </label>
                <input
                  type="text"
                  value={editing.date || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, date: e.target.value })
                  }
                  placeholder="Leave blank or add genuine dates"
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Caption
                </label>
                <input
                  type="text"
                  value={editing.caption}
                  onChange={(e) =>
                    setEditing({ ...editing, caption: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editing.description || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full border border-[#49372D]/20 px-4 py-2 text-xs text-[#65566E]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#30243A] px-5 py-2 text-xs font-medium text-[#F8F5EF]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
};
