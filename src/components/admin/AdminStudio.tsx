import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Download,
  Lock,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { validateMuseumImportPayload } from '../../utils/museumLogic';
import { mergeMuseumContent } from '../../utils/museumLogic';
import { DEFAULT_MUSEUM_CONTENT } from '../../data/defaultMuseumData';
import { saveMediaFile } from '../../utils/persistence';
import {
  AdoreArtwork,
  CustomExhibition,
  DreamCategory,
  DreamItem,
  LetterItem,
  VisualTheme,
} from '../../types/museum';

type AdminTab =
  | 'general'
  | 'adore'
  | 'portraits'
  | 'letters'
  | 'dreams'
  | 'favourites'
  | 'story'
  | 'birthday-secret'
  | 'music'
  | 'custom-wings'
  | 'backup';

export const AdminStudio: React.FC = () => {
  const {
    content,
    updateContent,
    resetContentToDefaults,
    resetProgress,
    navigateToRoom,
    registerMediaUrl,
  } = useMuseum();

  const [tab, setTab] = useState<AdminTab>('general');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 4000);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `museum-of-raya-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Museum content exported as JSON.');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const result = validateMuseumImportPayload(parsed);
      if (!result.ok) {
        notify(result.error);
        return;
      }
      updateContent(() =>
        mergeMuseumContent(DEFAULT_MUSEUM_CONTENT, result.content)
      );
      notify('Museum content imported and saved locally.');
    } catch {
      notify('Could not parse the selected JSON file.');
    }
    e.target.value = '';
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'general', label: 'Theme & Titles' },
    { id: 'adore', label: '01 · Adore' },
    { id: 'portraits', label: '02 · Portraits' },
    { id: 'dreams', label: '04 · Dreams' },
    { id: 'letters', label: '05 · Letters' },
    { id: 'favourites', label: 'Favourites & Private' },
    { id: 'story', label: 'Story Timeline' },
    { id: 'birthday-secret', label: 'Birthday & 7th Room' },
    { id: 'music', label: 'Music' },
    { id: 'custom-wings', label: 'New Exhibitions' },
    { id: 'backup', label: 'Backup & Storage' },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-8 pt-10 pb-28">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => navigateToRoom('lobby')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8065A5] hover:text-[#30243A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Museum Lobby</span>
        </button>

        {statusMessage && (
          <p className="rounded-full bg-[#8065A5]/15 px-4 py-1.5 text-xs font-medium text-[#30243A]">
            {statusMessage}
          </p>
        )}
      </div>

      <header className="rounded-2xl border border-[#C6A36A]/45 bg-white/90 p-6 sm:p-8 shadow-sm">
        <p className="text-xs uppercase tracking-[0.2em] text-[#8065A5]">
          Curator Studio · Private Administration
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#30243A]">
          Personalize The Museum of Raya
        </h1>
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#C6A36A]/35 bg-[#FBF8F2] p-4 text-xs leading-relaxed text-[#49372D]">
          <ShieldAlert className="h-4 w-4 shrink-0 text-[#8065A5] mt-0.5" />
          <div>
            <p>
              <strong>Local Prototype Persistence:</strong> All edits are saved in this browser’s{' '}
              <code>localStorage</code> and optional custom audio in{' '}
              <code>IndexedDB</code>. Local browser storage does not automatically synchronize across devices—use Backup &amp; Export to move data between browsers.
            </p>
            <p className="mt-1 text-[#65566E]">
              For a multi-device production deployment, connect a backend such as Firebase or Supabase with server-side administrator privileges and private storage access rules (never a client-side password).
            </p>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              tab === t.id
                ? 'bg-[#30243A] text-[#F8F5EF]'
                : 'border border-[#49372D]/15 bg-white/85 text-[#65566E] hover:text-[#30243A]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content Panel */}
      <section className="mt-6 rounded-2xl border border-[#C6A36A]/40 bg-white/95 p-6 sm:p-8 shadow-sm">
        {tab === 'general' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-[#30243A]">
              Visual Theme, Rendering &amp; Exhibition Titles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Visual Theme
                </label>
                <select
                  value={content.visualTheme}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      visualTheme: e.target.value as VisualTheme,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 bg-[#F8F5EF] px-4 py-2.5 text-sm"
                >
                  <option value="ivory-lavender">
                    Parisian Ivory &amp; Lavender (Signature)
                  </option>
                  <option value="midnight-plum">
                    Midnight Plum &amp; Champagne Gold
                  </option>
                  <option value="golden-hour">
                    Warm Sunflower Golden Hour
                  </option>
                </select>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#49372D]/15 bg-[#F8F5EF] px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-[#30243A]">
                    Simplified 3D Mode
                  </p>
                  <p className="text-xs text-[#65566E]">
                    Lighter particle &amp; shadow settings for older devices
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={content.simplified3DMode}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      simplified3DMode: e.target.checked,
                    }))
                  }
                  aria-label="Toggle Simplified 3D Mode"
                  className="h-4 w-4 accent-[#8065A5]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Main Tagline
                </label>
                <input
                  type="text"
                  value={content.mainTagline}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      mainTagline: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Welcome Heading
                </label>
                <input
                  type="text"
                  value={content.welcomeHeading}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      welcomeHeading: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                Welcome Message
              </label>
              <textarea
                rows={3}
                value={content.welcomeBody}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    welcomeBody: e.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2.5 text-sm"
              />
            </div>

            <div className="border-t border-[#49372D]/10 pt-5">
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#8065A5] mb-4">
                Exhibition Titles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  [
                    ['room01Title', 'Room 01 Title'],
                    ['room02Title', 'Room 02 Title'],
                    ['room03Title', 'Room 03 Title'],
                    ['room04Title', 'Room 04 Title'],
                    ['room05Title', 'Room 05 Title'],
                    ['room06Title', 'Room 06 Title'],
                    ['favouritesTitle', 'Favourites Title'],
                    ['storyTitle', 'Story of You Title'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-xs text-[#65566E]">{label}</label>
                    <input
                      type="text"
                      value={content.exhibitionTitles[key]}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          exhibitionTitles: {
                            ...prev.exhibitionTitles,
                            [key]: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#49372D]/20 px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'adore' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-[#30243A]">
                Room 01 · Artworks &amp; Reasons I Adore Her
              </h2>
              <button
                type="button"
                onClick={() => {
                  const newArt: AdoreArtwork = {
                    id: `adore-${Date.now()}`,
                    title: 'A new quality I admire.',
                    medium: 'Curated Study',
                    description: 'A short gallery plaque description.',
                    personalMessage: 'Write a sincere reflection here.',
                    motif: 'sunflower',
                    accentColor: '#B69AD6',
                  };
                  updateContent((prev) => ({
                    ...prev,
                    adoreArtworks: [...prev.adoreArtworks, newArt],
                  }));
                  notify('Added a new artwork slot.');
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#30243A] px-4 py-2 text-xs font-medium text-[#F8F5EF]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Artwork</span>
              </button>
            </div>

            <div className="space-y-4">
              {content.adoreArtworks.map((art) => (
                <div
                  key={art.id}
                  className="rounded-xl border border-[#49372D]/15 bg-[#FBF8F3] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <input
                      type="text"
                      value={art.title}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          adoreArtworks: prev.adoreArtworks.map((a) =>
                            a.id === art.id ? { ...a, title: e.target.value } : a
                          ),
                        }))
                      }
                      aria-label={`Artwork title for ${art.title}`}
                      className="flex-1 rounded-lg border border-[#49372D]/20 bg-white px-3 py-1.5 text-sm font-medium"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          adoreArtworks: prev.adoreArtworks.filter(
                            (a) => a.id !== art.id
                          ),
                        }))
                      }
                      aria-label={`Delete ${art.title}`}
                      className="rounded-lg p-2 text-rose-700 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={art.personalMessage}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        adoreArtworks: prev.adoreArtworks.map((a) =>
                          a.id === art.id
                            ? { ...a, personalMessage: e.target.value }
                            : a
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'portraits' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-[#30243A]">
              Room 02 · Smile Sketchbook &amp; Doodles
            </h2>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                Featured Quote
              </label>
              <input
                type="text"
                value={content.featuredSmileQuote}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    featuredSmileQuote: e.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.portraits.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-[#49372D]/15 bg-[#FBF8F3] p-4 space-y-3"
                >
                  <input
                    type="text"
                    value={p.title}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        portraits: prev.portraits.map((item) =>
                          item.id === p.id
                            ? { ...item, title: e.target.value }
                            : item
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-[#49372D]/20 bg-white px-3 py-1.5 text-sm font-medium"
                  />
                  <input
                    type="text"
                    value={p.caption}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        portraits: prev.portraits.map((item) =>
                          item.id === p.id
                            ? { ...item, caption: e.target.value }
                            : item
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-[#49372D]/20 bg-white px-3 py-1.5 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'dreams' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-[#30243A]">
                Room 04 · Future Hopes &amp; Invitations
              </h2>
              <button
                type="button"
                onClick={() => {
                  const newDream: DreamItem = {
                    id: `dream-${Date.now()}`,
                    category: 'DREAMS',
                    title: 'Another gentle plan.',
                    note: 'Whenever you feel like it.',
                  };
                  updateContent((prev) => ({
                    ...prev,
                    dreams: [...prev.dreams, newDream],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#30243A] px-4 py-2 text-xs font-medium text-[#F8F5EF]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Hope</span>
              </button>
            </div>

            <div className="space-y-3">
              {content.dreams.map((d) => (
                <div
                  key={d.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 rounded-xl border border-[#49372D]/15 bg-[#FBF8F3] p-4 items-center"
                >
                  <select
                    value={d.category}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        dreams: prev.dreams.map((item) =>
                          item.id === d.id
                            ? {
                                ...item,
                                category: e.target.value as DreamCategory,
                              }
                            : item
                        ),
                      }))
                    }
                    className="sm:col-span-3 rounded-lg border border-[#49372D]/20 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="TRAVEL">TRAVEL</option>
                    <option value="EVERYDAY MOMENTS">EVERYDAY MOMENTS</option>
                    <option value="DREAMS">DREAMS</option>
                  </select>
                  <input
                    type="text"
                    value={d.title}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        dreams: prev.dreams.map((item) =>
                          item.id === d.id
                            ? { ...item, title: e.target.value }
                            : item
                        ),
                      }))
                    }
                    className="sm:col-span-4 rounded-lg border border-[#49372D]/20 bg-white px-3 py-1.5 text-sm"
                  />
                  <input
                    type="text"
                    value={d.note}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        dreams: prev.dreams.map((item) =>
                          item.id === d.id
                            ? { ...item, note: e.target.value }
                            : item
                        ),
                      }))
                    }
                    className="sm:col-span-4 rounded-lg border border-[#49372D]/20 bg-white px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((prev) => ({
                        ...prev,
                        dreams: prev.dreams.filter((item) => item.id !== d.id),
                      }))
                    }
                    aria-label={`Delete ${d.title}`}
                    className="sm:col-span-1 justify-self-end p-1.5 text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'letters' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-[#30243A]">
                Room 05 · Letters &amp; Envelopes
              </h2>
              <button
                type="button"
                onClick={() => {
                  const newLetter: LetterItem = {
                    id: `letter-${Date.now()}`,
                    title: 'A new letter for you.',
                    promptLabel: 'Open anytime',
                    waxColor: '#C6A36A',
                    salutation: 'Dear Raya,',
                    bodyParagraphs: ['Write your message here.'],
                    signature: 'With warmth.',
                  };
                  updateContent((prev) => ({
                    ...prev,
                    letters: [...prev.letters, newLetter],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#30243A] px-4 py-2 text-xs font-medium text-[#F8F5EF]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Letter</span>
              </button>
            </div>

            <div className="space-y-4">
              {content.letters.map((l) => (
                <div
                  key={l.id}
                  className="rounded-xl border border-[#49372D]/15 bg-[#FBF8F3] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <input
                      type="text"
                      value={l.title}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          letters: prev.letters.map((item) =>
                            item.id === l.id
                              ? { ...item, title: e.target.value }
                              : item
                          ),
                        }))
                      }
                      className="flex-1 rounded-lg border border-[#49372D]/20 bg-white px-3 py-1.5 text-sm font-medium"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          letters: prev.letters.filter((item) => item.id !== l.id),
                        }))
                      }
                      aria-label={`Delete ${l.title}`}
                      className="p-1.5 text-rose-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={l.bodyParagraphs.join('\n\n')}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        letters: prev.letters.map((item) =>
                          item.id === l.id
                            ? {
                                ...item,
                                bodyParagraphs: e.target.value
                                  .split(/\n\s*\n/)
                                  .filter(Boolean),
                              }
                            : item
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'favourites' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-[#30243A]">
              Favourites &amp; Private Preference Field
            </h2>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                Range Rover Dedication
              </label>
              <textarea
                rows={2}
                value={content.favourites.rangeRoverDedication}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    favourites: {
                      ...prev.favourites,
                      rangeRoverDedication: e.target.value,
                    },
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2.5 text-sm"
              />
            </div>

            {/* Discreet Private Preference Field — NEVER shown publicly in the museum */}
            <div className="rounded-xl border border-[#8065A5]/45 bg-[#F4EEFA] p-5 space-y-4">
              <div className="flex items-center gap-2 text-[#30243A]">
                <Lock className="h-4 w-4 text-[#8065A5]" />
                <h3 className="font-editorial text-lg font-medium">
                  {content.favourites.privatePreference.title}
                </h3>
              </div>
              <p className="text-xs text-[#65566E] leading-relaxed">
                This private note is stored strictly inside Curator Studio and is never displayed anywhere in the public museum galleries.
              </p>

              <div>
                <label className="block text-xs font-medium text-[#30243A]">
                  Private Preference Note (Optional — unconfigured by default)
                </label>
                <input
                  type="text"
                  value={content.favourites.privatePreference.cigaretteNote}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      favourites: {
                        ...prev.favourites,
                        privatePreference: {
                          ...prev.favourites.privatePreference,
                          cigaretteNote: e.target.value,
                        },
                      },
                    }))
                  }
                  placeholder="Unconfigured — add private details only if you choose"
                  className="mt-1.5 w-full rounded-xl border border-[#8065A5]/30 bg-white px-4 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#30243A]">
                  Additional Private Curator Note
                </label>
                <textarea
                  rows={2}
                  value={content.favourites.privatePreference.extraPrivateNote}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      favourites: {
                        ...prev.favourites,
                        privatePreference: {
                          ...prev.favourites.privatePreference,
                          extraPrivateNote: e.target.value,
                        },
                      },
                    }))
                  }
                  placeholder="Optional private note..."
                  className="mt-1.5 w-full rounded-xl border border-[#8065A5]/30 bg-white px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {tab === 'story' && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl text-[#30243A]">
              The Story of You · Biographical Chapters
            </h2>
            {content.storyMilestones.map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-[#49372D]/15 bg-[#FBF8F3] p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-editorial text-base font-medium text-[#30243A]">
                    {m.number} — {m.location}
                  </span>
                  <input
                    type="text"
                    value={m.date || ''}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        storyMilestones: prev.storyMilestones.map((item) =>
                          item.id === m.id
                            ? { ...item, date: e.target.value }
                            : item
                        ),
                      }))
                    }
                    placeholder="Optional date"
                    className="rounded-lg border border-[#49372D]/20 bg-white px-3 py-1 text-xs"
                  />
                </div>
                <input
                  type="text"
                  value={m.caption}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      storyMilestones: prev.storyMilestones.map((item) =>
                        item.id === m.id
                          ? { ...item, caption: e.target.value }
                          : item
                      ),
                    }))
                  }
                  className="w-full rounded-lg border border-[#49372D]/20 bg-white px-3 py-1.5 text-sm"
                />
              </div>
            ))}
          </div>
        )}

        {tab === 'birthday-secret' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-[#30243A]">
              January 20 Birthday &amp; Secret Seventh Room
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Birthday Surprise Message
                </label>
                <textarea
                  rows={3}
                  value={content.birthday.surpriseMessage}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      birthday: {
                        ...prev.birthday,
                        surpriseMessage: e.target.value,
                      },
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Birthday Letter Body
                </label>
                <textarea
                  rows={3}
                  value={content.birthday.letterBody}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      birthday: {
                        ...prev.birthday,
                        letterBody: e.target.value,
                      },
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                id="always-countdown"
                type="checkbox"
                checked={content.birthday.alwaysShowCountdown}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    birthday: {
                      ...prev.birthday,
                      alwaysShowCountdown: e.target.checked,
                    },
                  }))
                }
                className="h-4 w-4 accent-[#8065A5]"
              />
              <label htmlFor="always-countdown" className="text-sm text-[#30243A]">
                Always show countdown to January 20 (otherwise shown within 60 days)
              </label>
            </div>

            <div className="border-t border-[#49372D]/12 pt-5 space-y-4">
              <h3 className="font-editorial text-xl text-[#30243A]">
                Secret Seventh Room (“{content.secretRoom.title}”)
              </h3>
              <input
                type="text"
                value={content.secretRoom.title}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    secretRoom: { ...prev.secretRoom, title: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-[#49372D]/20 px-4 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={content.secretRoom.letterBody}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    secretRoom: {
                      ...prev.secretRoom,
                      letterBody: e.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl border border-[#49372D]/20 px-4 py-2 text-sm"
              />
            </div>
          </div>
        )}

        {tab === 'music' && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl text-[#30243A]">
              Kannada Music Configuration
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Track Title
                </label>
                <input
                  type="text"
                  value={content.music.trackTitle}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      music: { ...prev.music, trackTitle: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Artist
                </label>
                <input
                  type="text"
                  value={content.music.artist}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      music: { ...prev.music, artist: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 px-4 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#30243A] px-5 py-2.5 text-xs font-medium text-[#F8F5EF]">
                <Upload className="h-3.5 w-3.5 text-[#C6A36A]" />
                <span>Upload Audio File (MP3/WAV/M4A)</span>
                <input
                  type="file"
                  accept="audio/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const rec = await saveMediaFile(file, 'music-raya-melody');
                    registerMediaUrl(rec.id, rec.dataUrl);
                    updateContent((prev) => ({
                      ...prev,
                      music: { ...prev.music, audioMediaId: rec.id },
                    }));
                    notify(`Audio loaded: ${file.name}`);
                  }}
                />
              </label>
            </div>
          </div>
        )}

        {tab === 'custom-wings' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-[#30243A]">
                Add New Exhibitions
              </h2>
              <button
                type="button"
                onClick={() => {
                  const newEx: CustomExhibition = {
                    id: `${Date.now()}`,
                    number: String(8 + content.customExhibitions.length).padStart(
                      2,
                      '0'
                    ),
                    title: 'A New Curated Gallery',
                    subtitle: 'Personal Collection',
                    description: 'A quiet new wing dedicated to something special.',
                    body: 'Write the story or dedication for this new wing here.',
                  };
                  updateContent((prev) => ({
                    ...prev,
                    customExhibitions: [...prev.customExhibitions, newEx],
                  }));
                  notify('New exhibition wing added to the lobby and directory.');
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#30243A] px-4 py-2 text-xs font-medium text-[#F8F5EF]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Create Exhibition</span>
              </button>
            </div>

            {content.customExhibitions.length === 0 ? (
              <p className="text-sm text-[#65566E]">
                No custom exhibitions created yet. Click “Create Exhibition” to add an additional wing to the museum.
              </p>
            ) : (
              <div className="space-y-4">
                {content.customExhibitions.map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-[#49372D]/15 bg-[#FBF8F3] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <input
                        type="text"
                        value={ex.title}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            customExhibitions: prev.customExhibitions.map((c) =>
                              c.id === ex.id
                                ? { ...c, title: e.target.value }
                                : c
                            ),
                          }))
                        }
                        className="flex-1 rounded-lg border border-[#49372D]/20 bg-white px-3 py-1.5 text-sm font-medium"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            customExhibitions: prev.customExhibitions.filter(
                              (c) => c.id !== ex.id
                            ),
                          }))
                        }
                        className="p-1.5 text-rose-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={ex.body}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          customExhibitions: prev.customExhibitions.map((c) =>
                            c.id === ex.id ? { ...c, body: e.target.value } : c
                          ),
                        }))
                      }
                      className="w-full rounded-lg border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'backup' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-[#30243A]">
              Export, Import &amp; Reset
            </h2>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-2 rounded-full bg-[#30243A] px-5 py-2.5 text-xs font-medium text-[#F8F5EF]"
              >
                <Download className="h-4 w-4 text-[#C6A36A]" />
                <span>Export Museum Content (JSON)</span>
              </button>

              <input
                ref={importInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportJson}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A36A] bg-white px-5 py-2.5 text-xs font-medium text-[#30243A]"
              >
                <Upload className="h-4 w-4 text-[#8065A5]" />
                <span>Import Backup JSON</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  notify('Visitor passport progress cleared.');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#49372D]/20 px-5 py-2.5 text-xs text-[#65566E] hover:text-[#30243A]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Passport Progress</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  resetContentToDefaults();
                  notify('Museum text restored to defaults.');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-rose-300 px-5 py-2.5 text-xs text-rose-700 hover:bg-rose-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restore Default Text</span>
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};
