import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Edit3,
  MapPin,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { MemoryItem, CoupleDoodleVariant } from '../../types/museum';
import {
  CoupleDoodleSvg,
  MEMORY_DOODLE_OPTIONS,
  pickCoupleDoodleVariant,
} from '../ui/CharacterDoodles';

export const Room03Memories: React.FC = () => {
  const { content, updateContent, navigateToRoom, markMemoryExplored } =
    useMuseum();

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [doodleVariant, setDoodleVariant] = useState<CoupleDoodleVariant>('night-walk');
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setTitle('');
    setDate('');
    setLocation('');
    setDescription('');
    setDoodleVariant('night-walk');
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (mem: MemoryItem) => {
    setEditingId(mem.id);
    setTitle(mem.title);
    setDate(mem.date);
    setLocation(mem.location || '');
    setDescription(mem.description);
    setDoodleVariant(mem.doodleVariant || 'walk');
    setError(null);
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Please enter both a memory title and a short description.');
      return;
    }

    const item: MemoryItem = {
      id: editingId || `memory-${Date.now()}`,
      title: title.trim(),
      date: date.trim() || 'Moment kept',
      location: location.trim() || undefined,
      description: description.trim(),
      doodleVariant,
    };

    updateContent((prev) => {
      const exists = prev.memories.some((m) => m.id === item.id);
      return {
        ...prev,
        memories: exists
          ? prev.memories.map((m) => (m.id === item.id ? item : m))
          : [item, ...prev.memories],
      };
    });

    markMemoryExplored(item.id);
    setFormOpen(false);
  };

  const handleDelete = (mem: MemoryItem) => {
    updateContent((prev) => ({
      ...prev,
      memories: prev.memories.filter((m) => m.id !== mem.id),
    }));
  };

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-8 pt-10 pb-28">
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
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#30243A] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#49372D] transition-colors"
        >
          <Plus className="h-3.5 w-3.5 text-[#C6A36A]" />
          <span>Add Memory</span>
        </button>
      </div>

      <header className="border-b border-[#49372D]/12 pb-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[#8065A5]">
          {content.exhibitionTitles.room03Subtitle}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#30243A]">
          {content.exhibitionTitles.room03Title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#65566E] leading-relaxed">
          A vintage scrapbook timeline created only for real, genuine moments—never invented ones. Read through the shared chapters kept here beside little boy-and-girl doodles, or add another note whenever a moment belongs.
        </p>
      </header>

      {/* Empty State when no memories yet */}
      {content.memories.length === 0 ? (
        <section className="mt-12 rounded-2xl border border-dashed border-[#C6A36A]/55 bg-gradient-to-br from-[#FBF8F3] to-[#F1EAF7] p-8 sm:p-12 text-center">
          <div className="mx-auto w-44 overflow-hidden rounded-xl border border-[#C6A36A]/40 bg-[#FBF8F3] shadow-sm">
            <CoupleDoodleSvg variant="walk" className="aspect-[3/4] w-full" />
          </div>
          <h2 className="mt-6 font-display text-3xl text-[#30243A]">
            Pages Awaiting Real Memories
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#65566E]">
            No shared moments have been written yet. This archive stays intentionally quiet until you choose to add a genuine note here.
          </p>
          <button
            type="button"
            onClick={openCreate}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#30243A] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F5EF] hover:bg-[#49372D] transition-colors"
          >
            <Plus className="h-4 w-4 text-[#C6A36A]" />
            <span>Add First Memory</span>
          </button>
        </section>
      ) : (
        <div className="mt-12 relative space-y-10 before:hidden md:before:block before:absolute before:left-8 before:top-4 before:bottom-4 before:w-px before:bg-[#C6A36A]/40">
          {content.memories.map((mem, idx) => {
            const variant = mem.doodleVariant ?? pickCoupleDoodleVariant(idx + 2);
            return (
              <article
                key={mem.id}
                onMouseEnter={() => markMemoryExplored(mem.id)}
                className="relative md:pl-20"
              >
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-[23px] top-8 h-4 w-4 rounded-full border-2 border-[#C6A36A] bg-[#F8F5EF]"
                />

                <div className="rounded-2xl border border-[#C6A36A]/35 bg-white/90 p-6 sm:p-8 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#8065A5]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{mem.date}</span>
                      </span>
                      {mem.location && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            <span>{mem.location}</span>
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(mem)}
                        aria-label={`Edit ${mem.title}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#49372D]/15 px-2.5 py-1 text-xs text-[#30243A] hover:border-[#8065A5]"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(mem)}
                        aria-label={`Delete ${mem.title}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#49372D]/15 px-2.5 py-1 text-xs text-rose-700 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-4">
                      <div className="champagne-frame overflow-hidden rounded-lg bg-[#FBF8F3] p-2">
                        <CoupleDoodleSvg
                          variant={variant}
                          className="aspect-[3/4] w-full rounded"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-8">
                      <h2 className="font-display text-3xl font-medium text-[#30243A]">
                        {mem.title}
                      </h2>
                      <p className="mt-3 font-editorial text-base leading-relaxed text-[#49372D]">
                        {mem.description}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Add / Edit Memory Modal */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Edit Memory' : 'Add Memory'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30243A]/60 p-4"
          onClick={() => setFormOpen(false)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#C6A36A]/55 bg-[#F8F5EF] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#49372D]/12 pb-4">
              <h2 className="font-display text-2xl font-medium text-[#30243A]">
                {editingId ? 'Edit Memory' : 'Add a Memory'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close memory form"
                className="rounded-lg p-1.5 text-[#65566E] hover:bg-[#30243A]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="mem-title"
                  className="block text-xs font-medium uppercase tracking-wider text-[#65566E]"
                >
                  Title
                </label>
                <input
                  id="mem-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Evening walk after rain"
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 bg-white px-4 py-2.5 text-sm text-[#30243A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="mem-date"
                    className="block text-xs font-medium uppercase tracking-wider text-[#65566E]"
                  >
                    Date
                  </label>
                  <input
                    id="mem-date"
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="e.g. October 14"
                    className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 bg-white px-4 py-2.5 text-sm text-[#30243A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mem-location"
                    className="block text-xs font-medium uppercase tracking-wider text-[#65566E]"
                  >
                    Location (Optional)
                  </label>
                  <input
                    id="mem-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Bengaluru"
                    className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 bg-white px-4 py-2.5 text-sm text-[#30243A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mem-doodle"
                  className="block text-xs font-medium uppercase tracking-wider text-[#65566E]"
                >
                  Character Doodle Scene
                </label>
                <select
                  id="mem-doodle"
                  value={doodleVariant}
                  onChange={(e) =>
                    setDoodleVariant(e.target.value as CoupleDoodleVariant)
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 bg-white px-4 py-2.5 text-sm text-[#30243A]"
                >
                  {MEMORY_DOODLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="mem-desc"
                  className="block text-xs font-medium uppercase tracking-wider text-[#65566E]"
                >
                  Description
                </label>
                <textarea
                  id="mem-desc"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write what you never want to forget about this moment..."
                  className="mt-1.5 w-full rounded-xl border border-[#49372D]/20 bg-white px-4 py-2.5 text-sm text-[#30243A]"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                  {error}
                </p>
              )}
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-full border border-[#49372D]/20 px-5 py-2 text-xs font-medium text-[#65566E]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#30243A] px-6 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#49372D]"
              >
                Save Memory
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
};
