import { useState } from 'react';
import { CATEGORIES } from '../data/defaults';
import { CardSize, CategoryId, StudentProfile } from '../types';
import { MediaBox } from './MediaBox';
import { RefusalBar } from './RefusalBar';
import { SpeechBanner } from './SpeechBanner';

interface HomeScreenProps {
  profile: StudentProfile;
  lastPhrase: string;
  bannerText: string | null;
  isSpeaking: boolean;
  activeCardId: string | null;
  onSpeak: (phrase: string, cardId?: string) => void;
  onReplay: () => void;
  onStopSpeech: () => void;
  onOpenCategory: (categoryId: CategoryId) => void;
  onOpenProfiles: () => void;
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

export function HomeScreen({
  profile,
  lastPhrase,
  bannerText,
  isSpeaking,
  activeCardId,
  onSpeak,
  onReplay,
  onStopSpeech,
  onOpenCategory,
  onOpenProfiles,
  onOpenTeacherPin,
}: HomeScreenProps) {
  const frequentCards = profile.cards.filter((c) => c.isFrequent);
  const [page, setPage] = useState(0);
  const perPage = Math.max(1, profile.maxVisible || 12);
  const totalPages = Math.max(1, Math.ceil(frequentCards.length / perPage));
  const safePage = Math.min(page, totalPages - 1);
  const visibleFrequent = frequentCards.slice(safePage * perPage, (safePage + 1) * perPage);

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 md:p-8 max-w-6xl mx-auto gap-6">
      {/* Sade Üst Çubuk: Uygulama Adı + Küçük Öğrenci Profili Göstergesi + Korumalı Öğretmen Girişi */}
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              record_voice_over
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface whitespace-nowrap">
              BENİM SESİM
            </h1>
            <button
              type="button"
              onClick={onOpenProfiles}
              className="inline-flex items-center gap-1.5 text-light-on-surface-variant hover:text-light-primary text-left w-fit cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                person
              </span>
              <span className="font-label text-label-md truncate">{profile.name}</span>
            </button>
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

      <main className="flex-1 flex flex-col gap-8">
        {/* 3 Büyük Görsel Kategori Kartı */}
        <section aria-label="Ana Kategoriler">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSpeak(cat.speakLabel);
                  onOpenCategory(cat.id);
                }}
                className={`h-full rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-4 flex flex-col items-center justify-between gap-4 active:scale-[0.98] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 cursor-pointer ${cat.borderHoverClass} ${cat.focusRingClass}`}
              >
                <MediaBox src={cat.img} alt={cat.title} mode="photo" icon={cat.icon} />
                <h2 className="font-title text-title-lg text-light-on-surface text-center text-balance py-1">
                  {cat.title}
                </h2>
              </button>
            ))}
          </div>
        </section>

        {/* SIK KULLANDIKLARIM Bölümü */}
        <section aria-labelledby="frequent-heading" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="frequent-heading" className="font-headline text-headline-md text-light-on-surface">
              SIK KULLANDIKLARIM
            </h2>
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  className="px-3.5 py-2 rounded-md border-2 border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md disabled:opacity-40 hover:border-light-primary cursor-pointer"
                >
                  Önceki
                </button>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums px-1">
                  {safePage + 1} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  className="px-3.5 py-2 rounded-md border-2 border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md disabled:opacity-40 hover:border-light-primary cursor-pointer"
                >
                  Sonraki
                </button>
              </div>
            )}
          </div>

          {visibleFrequent.length === 0 ? (
            <div className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-6 text-center">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Bu öğrenci için henüz ana ekrana sabitlenmiş kart bulunmuyor. Öğretmen Paneli üzerinden kart sabitleyebilirsiniz.
              </p>
            </div>
          ) : (
            <div className={getGridClass(profile.cardSize)}>
              {visibleFrequent.map((item) => {
                const isActive = activeCardId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSpeak(item.phrase, item.id)}
                    className={`h-full rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-3.5 flex flex-col items-center justify-between gap-3 text-center hover:border-light-primary active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                      isActive ? 'ring-4 ring-light-primary border-light-primary' : ''
                    }`}
                  >
                    <MediaBox
                      src={item.customImg || item.img}
                      alt={item.label}
                      mode={item.mode}
                      icon={item.icon}
                      iconSizeClass={profile.cardSize === 'xlarge' ? 'text-[80px]' : 'text-[60px]'}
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
        </section>
      </main>

      <RefusalBar activeCardId={activeCardId} onSpeak={onSpeak} />

      <p className="text-center font-label text-label-sm text-light-on-surface-variant">
        Hazırlayan: Cennet Çetin Koca · Özel Eğitim Öğretmeni
      </p>
    </div>
  );
}
