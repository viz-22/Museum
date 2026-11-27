import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';

export const RoomCustomExhibition: React.FC<{ exhibitionId: string }> = ({
  exhibitionId,
}) => {
  const { content, navigateToRoom, resolveMediaUrl } = useMuseum();
  const cleanId = exhibitionId.replace(/^custom-/, '');
  const exhibition = content.customExhibitions.find((e) => e.id === cleanId);

  if (!exhibition) {
    return (
      <main className="mx-auto max-w-3xl px-6 pt-16 pb-28 text-center">
        <p className="font-editorial text-xl text-[#30243A]">
          This wing could not be found.
        </p>
        <button
          type="button"
          onClick={() => navigateToRoom('lobby')}
          className="mt-5 rounded-full bg-[#30243A] px-5 py-2 text-xs text-[#F8F5EF]"
        >
          Return to Lobby
        </button>
      </main>
    );
  }

  const imgUrl = resolveMediaUrl(exhibition.imageId);

  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-8 pt-10 pb-28">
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
          Exhibition {exhibition.number} · {exhibition.subtitle}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#30243A]">
          {exhibition.title}
        </h1>
        <p className="mt-3 text-base text-[#65566E]">{exhibition.description}</p>
      </header>

      <article className="mt-10 rounded-2xl border border-[#C6A36A]/45 bg-white/90 p-7 sm:p-10 shadow-sm">
        {imgUrl && (
          <img
            src={imgUrl}
            alt={exhibition.title}
            className="mb-6 max-h-96 w-full rounded-xl object-cover"
            referrerPolicy="no-referrer"
          />
        )}
        <p className="font-editorial text-lg leading-relaxed text-[#49372D] whitespace-pre-line">
          {exhibition.body}
        </p>
      </article>
    </main>
  );
};
