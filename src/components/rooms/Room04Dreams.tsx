import React, { useState } from 'react';
import { ArrowLeft, Check, Edit3, Plus, Sparkles, X } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { DreamCategory, DreamItem } from '../../types/museum';
import { SunflowerIllustration } from '../ui/BotanicalIllustrations';

export const Room04Dreams: React.FC = () => {
  const { content, updateContent, navigateToRoom } = useMuseum();
  const [activeCategory, setActiveCategory] = useState<'ALL' | DreamCategory>(
    'ALL'
  );
  const [editingDream, setEditingDream] = useState<DreamItem | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newCategory, setNewCategory] = useState<DreamCategory>('TRAVEL');
  const [addOpen, setAddOpen] = useState(false);

  const categories: ('ALL' | DreamCategory)[] = [
    'ALL',
    'TRAVEL',
    'EVERYDAY MOMENTS',
    'DREAMS',
  ];

  const visibleDreams =
    activeCategory === 'ALL'
      ? content.dreams
      : content.dreams.filter((d) => d.category === activeCategory);

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDream || !editingDream.title.trim()) return;
    updateContent((prev) => ({
      ...prev,
      dreams: prev.dreams.map((d) =>
        d.id === editingDream.id ? editingDream : d
      ),
    }));
    setEditingDream(null);
  };

  const handleAddDream = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item: DreamItem = {
      id: `dream-${Date.now()}`,
      category: newCategory,
      title: newTitle.trim(),
      note: newNote.trim() || 'An unhurried invitation for whenever you wish.',
    };
    updateContent((prev) => ({
      ...prev,
      dreams: [...prev.dreams, item],
    }));
    setNewTitle('');
    setNewNote('');
    setAddOpen(false);
  };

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
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A36A]/60 bg-white/85 px-4 py-1.5 text-xs font-medium text-[#30243A] hover:border-[#8065A5]"
        >
          <Plus className="h-3.5 w-3.5 text-[#8065A5]" />
          <span>Add Hope</span>
        </button>
      </div>

      <header className="border-b border-[#49372D]/12 pb-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[#8065A5]">
          {content.exhibitionTitles.room04Subtitle}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#30243A]">
          {content.exhibitionTitles.room04Title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#65566E] leading-relaxed">
          Every installation here is a gentle hope and an open invitation—never a demand or expectation. You are always free to choose what makes you happiest.
        </p>
      </header>

      {/* Centerpiece: One day, we will. */}
      <section className="mt-10 rounded-2xl border border-[#C6A36A]/50 bg-gradient-to-br from-[#EFE7F7] via-[#F8F5EF] to-[#F7EFE0] p-8 sm:p-10 text-center">
        <div className="mx-auto flex justify-center">
          <SunflowerIllustration className="h-12 w-12" />
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl italic font-medium text-[#30243A]">
          “{content.oneDayWeWillHeading}”
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#49372D]">
          {content.oneDayWeWillNote}
        </p>
      </section>

      {/* Interactive Category Filter Tabs */}
      <div className="mt-10 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider transition-colors whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-[#30243A] text-[#F8F5EF]'
                : 'border border-[#49372D]/15 bg-white/80 text-[#65566E] hover:text-[#30243A]'
            }`}
          >
            {cat === 'ALL' ? 'All Hopes' : cat}
          </button>
        ))}
      </div>

      {/* Installations Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleDreams.map((dream) => (
          <article
            key={dream.id}
            className="flex flex-col justify-between rounded-2xl border border-[#C6A36A]/35 bg-white/85 p-6 shadow-sm hover:border-[#8065A5]/60 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#8065A5]">
                  {dream.category}
                </span>
                <button
                  type="button"
                  onClick={() => setEditingDream({ ...dream })}
                  aria-label={`Edit ${dream.title}`}
                  className="rounded-lg p-1.5 text-[#65566E] hover:bg-[#30243A]/8 hover:text-[#30243A]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
              </div>
              <h3 className="mt-3 font-editorial text-xl font-medium text-[#30243A]">
                {dream.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#65566E]">
                {dream.note}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-1.5 text-[11px] text-[#8065A5]">
              <Sparkles className="h-3.5 w-3.5 text-[#C6A36A]" />
              <span>An open invitation</span>
            </div>
          </article>
        ))}
      </div>

      {/* Edit Dream Modal */}
      {editingDream && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit Hope"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30243A]/60 p-4"
          onClick={() => setEditingDream(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#C6A36A]/55 bg-[#F8F5EF] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#49372D]/12">
              <h3 className="font-display text-2xl text-[#30243A]">
                Edit Invitation
              </h3>
              <button
                type="button"
                onClick={() => setEditingDream(null)}
                aria-label="Close modal"
                className="p-1 text-[#65566E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Category
                </label>
                <select
                  value={editingDream.category}
                  onChange={(e) =>
                    setEditingDream({
                      ...editingDream,
                      category: e.target.value as DreamCategory,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                >
                  <option value="TRAVEL">TRAVEL</option>
                  <option value="EVERYDAY MOMENTS">EVERYDAY MOMENTS</option>
                  <option value="DREAMS">DREAMS</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Title
                </label>
                <input
                  type="text"
                  value={editingDream.title}
                  onChange={(e) =>
                    setEditingDream({ ...editingDream, title: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Note
                </label>
                <textarea
                  rows={3}
                  value={editingDream.note}
                  onChange={(e) =>
                    setEditingDream({ ...editingDream, note: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingDream(null)}
                className="rounded-full border border-[#49372D]/20 px-4 py-2 text-xs text-[#65566E]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#30243A] px-5 py-2 text-xs font-medium text-[#F8F5EF]"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Save</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Dream Modal */}
      {addOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add New Hope"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30243A]/60 p-4"
          onClick={() => setAddOpen(false)}
        >
          <form
            onSubmit={handleAddDream}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#C6A36A]/55 bg-[#F8F5EF] p-6 shadow-2xl"
          >
            <h3 className="font-display text-2xl text-[#30243A]">
              Add a Future Hope
            </h3>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as DreamCategory)}
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                >
                  <option value="TRAVEL">TRAVEL</option>
                  <option value="EVERYDAY MOMENTS">EVERYDAY MOMENTS</option>
                  <option value="DREAMS">DREAMS</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Watch the sunrise by the coast"
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#65566E]">
                  Note
                </label>
                <textarea
                  rows={3}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="A quiet morning coffee with nowhere to be..."
                  className="mt-1 w-full rounded-xl border border-[#49372D]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="rounded-full border border-[#49372D]/20 px-4 py-2 text-xs text-[#65566E]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#30243A] px-5 py-2 text-xs font-medium text-[#F8F5EF]"
              >
                Add Invitation
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
};
