import { useState } from 'react';
import { StudentProfile } from '../types';
import { AacArtwork } from './AacArtwork';

interface ProfileSelectionScreenProps {
  profiles: StudentProfile[];
  activeProfileId: string;
  onSelectProfile: (profileId: string) => void;
  onGoHome: () => void;
  onOpenTeacherPin: () => void;
}

function ProfileAvatar({ photo, name }: { photo?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const isSvgRef = Boolean(photo && photo.startsWith('svg:'));

  return (
    <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-light-outline-variant bg-light-surface-container flex items-center justify-center shrink-0">
      {isSvgRef && photo ? (
        <AacArtwork artworkId={photo.slice(4)} className="w-full h-full" />
      ) : photo && !failed ? (
        <img
          src={photo}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="material-symbols-outlined text-display-lg text-light-primary" aria-hidden="true">
          person
        </span>
      )}
    </div>
  );
}

export function ProfileSelectionScreen({
  profiles,
  activeProfileId,
  onSelectProfile,
  onGoHome,
  onOpenTeacherPin,
}: ProfileSelectionScreenProps) {
  return (
    <div className="min-h-screen flex flex-col p-6 md:p-8 max-w-5xl mx-auto gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-light-outline-variant">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-light-primary hover:bg-light-primary-container active:scale-[0.98] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              home
            </span>
            <span className="font-label text-label-lg">Ana Sayfa</span>
          </button>
          <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface">
            Öğrenci Profili Seçimi
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenTeacherPin}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant hover:border-light-primary active:scale-[0.98] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
            lock
          </span>
          <span className="font-label text-label-lg">Öğretmen Girişi</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col gap-6">
        <p className="font-body text-body-lg text-light-on-surface-variant">
          Kullanılacak öğrenci profilini seçin. Her profil kendi kart düzenine, sık kullandıklarına ve seslendirme ayarlarına sahiptir.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 items-stretch">
          {profiles.map((p) => {
            const isActive = p.id === activeProfileId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProfile(p.id)}
                className={
                  isActive
                    ? 'h-full rounded-md bg-light-surface-container-lowest border-2 border-light-primary ring-4 ring-light-primary p-5 flex flex-col items-center justify-between gap-4 text-center cursor-pointer transition-transform duration-150 active:scale-[0.98]'
                    : 'h-full rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant hover:border-light-primary p-5 flex flex-col items-center justify-between gap-4 text-center cursor-pointer transition-transform duration-150 active:scale-[0.98]'
                }
              >
                <ProfileAvatar photo={p.photo} name={p.name} />
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-lg text-light-on-surface">{p.name}</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {p.grade || 'Özel Eğitim Öğrencisi'}
                  </span>
                  <span className="font-label text-label-sm text-light-primary mt-1 tabular-nums">
                    {p.maxVisible || 12} kartlık düzen · {p.touchDelayMs ?? 300} ms gecikme
                  </span>
                </div>
                <span
                  className={
                    isActive
                      ? 'px-3.5 py-1.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-md'
                      : 'px-3.5 py-1.5 rounded-md bg-light-surface-container text-light-on-surface-variant font-label text-label-md'
                  }
                >
                  {isActive ? 'Aktif Profil' : 'Profili Seç'}
                </span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
