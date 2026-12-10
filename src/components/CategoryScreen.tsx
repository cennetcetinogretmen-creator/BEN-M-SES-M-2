import { useState } from 'react';
import { CATEGORIES } from '../data/defaults';
import { CardSize, CategoryId, StudentProfile } from '../types';
import { MediaBox } from './MediaBox';
import { RefusalBar } from './RefusalBar';
import { SpeechBanner } from './SpeechBanner';

interface CategoryScreenProps {
  profile: StudentProfile;
  categoryId: CategoryId;
  lastPhrase: string;
  bannerText: string | null;
  isSpeaking: boolean;
  activeCardId: string | null;
  onSpeak: (phrase: string, cardId?: string) => void;
  onReplay: () => void;
  onStopSpeech: () => void;
  onGoHome: () => void;
  onOpenTeacherPin: () => void;
}

function getGridClass(cardSize: CardSize): string {
  switch (cardSize) {
    case 'medium':
      return 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 items-stretch';
    case 'xlarge':
      return 'grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch';
    case 'large':
    default:
      return 'grid grid-cols-2 md:grid-cols-3 gap-5 items-stretch';
  }
}

export function CategoryScreen({
  profile,
  categoryId,
  lastPhrase,
  bannerText,
  isSpeaking,
  activeCardId,
  onSpeak,
  onReplay,
  onStopSpeech,
  onGoHome,
  onOpenTeacherPin,
}: CategoryScreenProps) {
  const category = CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
  const cards = profile.cards.filter((c) => c.category === categoryId);
  const [page, setPage] = useState(0);
  const perPage = Math.max(1, profile.maxVisible || 12);
  const totalPages = Math.max(1, Math.ceil(cards.length / perPage));
  const safePage = Math.min(page, totalPages - 1);
  const visibleCards = cards.slice(safePage * perPage, (safePage + 1) * perPage);

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 md:p-8 max-w-6xl mx-auto gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-light-outline-variant">
        <div className="flex items-center gap-3 min-w-0">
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
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface truncate">
              {category.title}
            </h1>
            <span className="font-label text-label-md text-light-on-surface-variant truncate">
              {profile.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {lastPhrase && (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant hover:border-light-primary active:scale-[0.98] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                aria-hidden="true"
              >
                volume_up
              </span>
              <span className="font-label text-label-lg">Tekrar Dinle</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenTeacherPin}
            aria-label="Öğretmen Girişi"
            title="Öğretmen Girişi (PIN)"
            className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-low text-light-on-surface-variant border-2 border-light-outline-variant hover:border-light-primary hover:text-light-primary active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              lock
            </span>
          </button>
        </div>
      </header>

      <SpeechBanner text={bannerText} isSpeaking={isSpeaking} onStop={onStopSpeech} />

      <main className="flex-1 flex flex-col gap-5">
        {totalPages > 1 && (
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="px-4 py-2 rounded-md border-2 border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md disabled:opacity-40 hover:border-light-primary cursor-pointer"
            >
              Önceki
            </button>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums px-2">
              {safePage + 1} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="px-4 py-2 rounded-md border-2 border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md disabled:opacity-40 hover:border-light-primary cursor-pointer"
            >
              Sonraki
            </button>
          </div>
        )}

        {visibleCards.length === 0 ? (
          <div className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-8 text-center">
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Bu kategoride henüz iletişim kartı bulunmuyor. Öğretmen Paneli üzerinden yeni kart ekleyebilirsiniz.
            </p>
          </div>
        ) : (
          <div className={getGridClass(profile.cardSize)}>
            {visibleCards.map((item) => {
              const isActive = activeCardId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSpeak(item.phrase, item.id)}
                  className={`h-full rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-4 flex flex-col items-center justify-between gap-3 text-center hover:border-light-primary active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                    isActive ? 'ring-4 ring-light-primary border-light-primary' : ''
                  }`}
                >
                  <MediaBox
                    src={item.customImg || item.img}
                    alt={item.label}
                    mode={item.mode}
                    icon={item.icon}
                    iconSizeClass={profile.cardSize === 'xlarge' ? 'text-[80px]' : 'text-[64px]'}
                  />
                  <span
                    className={`font-title ${
                      profile.cardSize === 'xlarge' ? 'text-title-lg' : 'text-title-md'
                    } text-light-on-surface text-balance`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </main>

      <RefusalBar activeCardId={activeCardId} onSpeak={onSpeak} />
    </div>
  );
}
