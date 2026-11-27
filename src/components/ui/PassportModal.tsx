import React from 'react';
import { Award, Check, Lock, Sparkles, X } from 'lucide-react';
import { useMuseum } from '../../utils/MuseumContext';
import { calculatePassportSummary } from '../../utils/museumLogic';
import { RoomId } from '../../types/museum';

interface PassportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PassportModal: React.FC<PassportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { content, progress, navigateToRoom } = useMuseum();

  if (!isOpen) return null;

  const summary = calculatePassportSummary(progress, content);

  const primaryRooms: { id: RoomId; num: string; title: string }[] = [
    { id: 'room-01', num: '01', title: content.exhibitionTitles.room01Title },
    { id: 'room-02', num: '02', title: content.exhibitionTitles.room02Title },
    { id: 'room-03', num: '03', title: content.exhibitionTitles.room03Title },
    { id: 'room-04', num: '04', title: content.exhibitionTitles.room04Title },
    { id: 'room-05', num: '05', title: content.exhibitionTitles.room05Title },
    { id: 'room-06', num: '06', title: content.exhibitionTitles.room06Title },
  ];

  const handleGo = (roomId: RoomId) => {
    navigateToRoom(roomId);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Museum Passport"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#30243A]/55 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#F8F5EF] p-6 sm:p-8 shadow-2xl border border-[#C6A36A]/45 text-[#30243A]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#49372D]/12 pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#8065A5]">
              Museum Passport
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium text-[#30243A]">
              Your little journey through the Museum of Raya.
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Museum Passport"
            className="rounded-lg p-2 text-[#65566E] hover:bg-[#30243A]/8 hover:text-[#30243A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Discovery Summary */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-white/80 p-3.5 border border-[#49372D]/10">
            <p className="text-[11px] uppercase tracking-wider text-[#65566E]">
              Exhibitions
            </p>
            <p className="mt-1 font-editorial text-2xl text-[#30243A] tabular-nums">
              {summary.exhibitionsVisitedCount}/{summary.exhibitionsTotalCount}
            </p>
          </div>
          <div className="rounded-xl bg-white/80 p-3.5 border border-[#49372D]/10">
            <p className="text-[11px] uppercase tracking-wider text-[#65566E]">
              Artworks
            </p>
            <p className="mt-1 font-editorial text-2xl text-[#30243A] tabular-nums">
              {summary.artworksDiscoveredCount}/{summary.artworksTotalCount}
            </p>
          </div>
          <div className="rounded-xl bg-white/80 p-3.5 border border-[#49372D]/10">
            <p className="text-[11px] uppercase tracking-wider text-[#65566E]">
              Letters
            </p>
            <p className="mt-1 font-editorial text-2xl text-[#30243A] tabular-nums">
              {summary.lettersOpenedCount}/{summary.lettersTotalCount}
            </p>
          </div>
          <div className="rounded-xl bg-white/80 p-3.5 border border-[#49372D]/10">
            <p className="text-[11px] uppercase tracking-wider text-[#65566E]">
              Memories
            </p>
            <p className="mt-1 font-editorial text-2xl text-[#30243A] tabular-nums">
              {summary.memoriesExploredCount}/{summary.memoriesTotalCount}
            </p>
          </div>
        </div>

        {/* Subtle progress bar */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs text-[#65566E] mb-1.5">
            <span>Gallery Exploration</span>
            <span className="tabular-nums">{summary.overallPercentage}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#30243A]/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B69AD6] to-[#C6A36A] transition-all duration-500"
              style={{ width: `${summary.overallPercentage}%` }}
            />
          </div>
        </div>

        {/* Six Primary Wings */}
        <div className="mt-6">
          <h3 className="text-xs uppercase tracking-[0.16em] text-[#65566E] mb-3">
            Primary Exhibitions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {primaryRooms.map((room) => {
              const visited = progress.visitedRooms.includes(room.id);
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleGo(room.id)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#49372D]/12 bg-white/75 px-4 py-3 text-left hover:border-[#8065A5]/50 transition-colors"
                >
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium text-[#8065A5]">
                      Room {room.num}
                    </span>
                    <p className="font-editorial text-sm text-[#30243A] truncate">
                      {room.title}
                    </p>
                  </div>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                      visited
                        ? 'bg-[#8065A5] text-white'
                        : 'border border-[#49372D]/20 text-[#65566E]'
                    }`}
                  >
                    {visited ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <span className="text-[10px]">{room.num}</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Secret Seventh Room Status */}
        <div className="mt-6 rounded-xl border border-[#C6A36A]/45 bg-gradient-to-r from-[#F8F5EF] to-[#F1E8F8] p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C6A36A]/20 text-[#8065A5]">
              {summary.secretUnlocked ? (
                <Sparkles className="h-5 w-5 text-[#C6A36A]" />
              ) : (
                <Lock className="h-4 w-4 text-[#65566E]" />
              )}
            </div>
            <div>
              <p className="font-editorial text-base text-[#30243A]">
                {summary.secretUnlocked
                  ? content.secretRoom.title
                  : 'A Hidden Golden Door'}
              </p>
              <p className="text-xs text-[#65566E]">
                {summary.secretUnlocked
                  ? 'Unlocked — all six primary exhibitions have been visited.'
                  : 'Visit all six primary exhibitions to reveal the final surprise.'}
              </p>
            </div>
          </div>

          {summary.secretUnlocked ? (
            <button
              type="button"
              onClick={() => handleGo('secret-07')}
              className="shrink-0 rounded-lg bg-[#30243A] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#49372D] transition-colors whitespace-nowrap"
            >
              Enter Room
            </button>
          ) : (
            <span className="shrink-0 inline-flex items-center gap-1 text-xs text-[#65566E]">
              <Award className="h-3.5 w-3.5" />
              <span>
                {primaryRooms.filter((r) => progress.visitedRooms.includes(r.id)).length}/6
              </span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
