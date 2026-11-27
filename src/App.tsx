import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { MuseumProvider, useMuseum } from './utils/MuseumContext';
import { FloatingNav } from './components/ui/FloatingNav';
import { MusicPlayer } from './components/ui/MusicPlayer';
import { PassportModal } from './components/ui/PassportModal';
import { EntranceScreen } from './components/rooms/EntranceScreen';
import { MuseumLobby } from './components/rooms/MuseumLobby';
import { Room01Adore } from './components/rooms/Room01Adore';
import { Room02Smile } from './components/rooms/Room02Smile';
import { Room03Memories } from './components/rooms/Room03Memories';
import { Room04Dreams } from './components/rooms/Room04Dreams';
import { Room05Letters } from './components/rooms/Room05Letters';
import { Room06Irreplaceable } from './components/rooms/Room06Irreplaceable';
import { RoomFavourites } from './components/rooms/RoomFavourites';
import { RoomStoryOfYou } from './components/rooms/RoomStoryOfYou';
import { RoomBirthday } from './components/rooms/RoomBirthday';
import { RoomSecretSeventh } from './components/rooms/RoomSecretSeventh';
import { RoomCustomExhibition } from './components/rooms/RoomCustomExhibition';
import { AdminStudio } from './components/admin/AdminStudio';

const MuseumShell: React.FC = () => {
  const {
    currentRoom,
    navigateToRoom,
    justUnlockedSecret,
    dismissSecretUnlockBanner,
  } = useMuseum();

  const [passportOpen, setPassportOpen] = useState(false);
  const [musicOpen, setMusicOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const renderRoom = () => {
    if (currentRoom === 'entrance') return <EntranceScreen />;
    if (currentRoom === 'lobby') return <MuseumLobby />;
    if (currentRoom === 'room-01') return <Room01Adore />;
    if (currentRoom === 'room-02') return <Room02Smile />;
    if (currentRoom === 'room-03') return <Room03Memories />;
    if (currentRoom === 'room-04') return <Room04Dreams />;
    if (currentRoom === 'room-05') return <Room05Letters />;
    if (currentRoom === 'room-06') return <Room06Irreplaceable />;
    if (currentRoom === 'favourites') return <RoomFavourites />;
    if (currentRoom === 'story') return <RoomStoryOfYou />;
    if (currentRoom === 'birthday') return <RoomBirthday />;
    if (currentRoom === 'secret-07') return <RoomSecretSeventh />;
    if (currentRoom === 'admin') return <AdminStudio />;
    if (currentRoom.startsWith('custom-')) {
      return <RoomCustomExhibition exhibitionId={currentRoom} />;
    }
    return <MuseumLobby />;
  };

  return (
    <div className="min-h-screen bg-[var(--museum-ivory)] text-[var(--museum-text)] transition-colors duration-300">
      <FloatingNav
        onOpenPassport={() => setPassportOpen(true)}
        onToggleMusic={() => setMusicOpen((o) => !o)}
        musicPlaying={musicPlaying}
      />

      {justUnlockedSecret && currentRoom !== 'secret-07' && (
        <div
          role="status"
          className="mx-auto mt-4 max-w-2xl px-4"
        >
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#C6A36A] bg-[#30243A] px-5 py-3.5 text-[#F8F5EF] shadow-lg">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 shrink-0 text-[#E6C587]" />
              <p className="text-xs sm:text-sm">
                A golden doorway has appeared—the seventh room is now open.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  dismissSecretUnlockBanner();
                  navigateToRoom('secret-07');
                }}
                className="rounded-full bg-[#C6A36A] px-3.5 py-1 text-xs font-medium text-[#30243A]"
              >
                Visit
              </button>
              <button
                type="button"
                onClick={dismissSecretUnlockBanner}
                aria-label="Dismiss notification"
                className="p-1 text-[#E3D4F4] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {renderRoom()}

      <MusicPlayer
        isOpen={musicOpen}
        onClose={() => setMusicOpen(false)}
        onStatusChange={setMusicPlaying}
      />

      <PassportModal
        isOpen={passportOpen}
        onClose={() => setPassportOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <MuseumProvider>
      <MuseumShell />
    </MuseumProvider>
  );
}
