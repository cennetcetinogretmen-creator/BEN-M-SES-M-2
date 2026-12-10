import { useState } from 'react';
import { CardSize, StudentProfile } from '../types';
import { speakTurkish } from '../utils/speech';

interface PersonalizationScreenProps {
  profile: StudentProfile;
  onSave: (updated: StudentProfile) => void;
  onBackToPanel: () => void;
}

export function PersonalizationScreen({
  profile,
  onSave,
  onBackToPanel,
}: PersonalizationScreenProps) {
  const [name, setName] = useState(profile.name);
  const [grade, setGrade] = useState(profile.grade);
  const [photo, setPhoto] = useState(profile.photo || '');
  const [maxVisible, setMaxVisible] = useState(profile.maxVisible || 12);
  const [cardSize, setCardSize] = useState<CardSize>(profile.cardSize || 'large');
  const [volumePct, setVolumePct] = useState(Math.round((profile.speechVolume ?? 1.0) * 100));
  const [touchDelayMs, setTouchDelayMs] = useState(profile.touchDelayMs ?? 300);
  const [frequentIds, setFrequentIds] = useState<Set<string>>(
    () => new Set(profile.cards.filter((c) => c.isFrequent).map((c) => c.id)),
  );
  const [savedMsg, setSavedMsg] = useState(false);

  const handlePhotoUpload = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (r) => {
      if (typeof r.target?.result === 'string') {
        setPhoto(r.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleFrequentId = (cardId: string) => {
    setFrequentIds((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  };

  const handleSave = () => {
    const updated: StudentProfile = {
      ...profile,
      name: name.trim() || profile.name,
      grade: grade.trim() || profile.grade,
      photo: photo || undefined,
      maxVisible,
      cardSize,
      speechVolume: Math.max(0.2, Math.min(1, volumePct / 100)),
      touchDelayMs,
      cards: profile.cards.map((c) => ({
        ...c,
        isFrequent: frequentIds.has(c.id),
      })),
    };
    onSave(updated);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col p-6 md:p-8 max-w-5xl mx-auto gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-light-outline-variant">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToPanel}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-light-primary hover:bg-light-primary-container active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
            <span className="font-label text-label-lg">Öğretmen Paneli</span>
          </button>
          <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface">
            Öğrenci Kişiselleştirme
          </h1>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-light-primary hover:bg-light-primary-container active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            check
          </span>
          <span className="font-label text-label-lg">Tercihleri Kaydet</span>
        </button>
      </header>

      {savedMsg && (
        <div
          role="status"
          className="flex items-center gap-2 px-4 py-3 rounded-md bg-success text-on-success"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            check_circle
          </span>
          <span className="font-label text-label-lg">
            Öğrenci kişiselleştirme ayarları kaydedildi.
          </span>
        </div>
      )}

      <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profil Kimliği */}
        <article className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-5 flex flex-col gap-4">
          <h2 className="font-title text-title-md text-light-on-surface">
            Öğrenci Profili Bilgileri
          </h2>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Ad veya Takma Ad
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Sınıf veya Grup
            </span>
            <input
              type="text"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Profil Fotoğrafı (İsteğe Bağlı)
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="px-3 py-2 rounded bg-light-surface-container-low border-2 border-light-outline-variant font-body text-body-md"
            />
          </label>
        </article>

        {/* Izgara ve Kart Boyutu */}
        <article className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-5 flex flex-col gap-4">
          <h2 className="font-title text-title-md text-light-on-surface">
            Ekran ve Kart Düzeni
          </h2>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Sayfa Başına Kart Sayısı
            </span>
            <select
              value={maxVisible}
              onChange={(e) => setMaxVisible(Number(e.target.value))}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            >
              <option value={4}>4 Kart (Çok Geniş)</option>
              <option value={6}>6 Kart (Geniş)</option>
              <option value={8}>8 Kart</option>
              <option value={9}>9 Kart</option>
              <option value={12}>12 Kart (Standart)</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Kart Boyutu</span>
            <select
              value={cardSize}
              onChange={(e) => setCardSize(e.target.value as CardSize)}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            >
              <option value="medium">Orta</option>
              <option value="large">Büyük (Önerilen)</option>
              <option value="xlarge">Çok Büyük</option>
            </select>
          </label>
        </article>

        {/* Ses ve Dokunma Güvenliği */}
        <article className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-5 flex flex-col gap-4">
          <h2 className="font-title text-title-md text-light-on-surface">
            Seslendirme ve Dokunma Gecikmesi
          </h2>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label htmlFor="volume-slider" className="font-label text-label-md text-light-on-surface">
                Ses Seviyesi (%{volumePct})
              </label>
              <button
                type="button"
                onClick={() => speakTurkish(`Merhaba ${name}, ses seviyesi test ediliyor.`, volumePct / 100)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-primary font-label text-label-sm hover:border-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  volume_up
                </span>
                <span>Sesi Test Et</span>
              </button>
            </div>
            <input
              id="volume-slider"
              type="range"
              min={20}
              max={100}
              value={volumePct}
              onChange={(e) => setVolumePct(Number(e.target.value))}
              className="w-full accent-light-primary"
            />
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Yanlışlıkla Tekrar Dokunmayı Önleme Gecikmesi
            </span>
            <select
              value={touchDelayMs}
              onChange={(e) => setTouchDelayMs(Number(e.target.value))}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            >
              <option value={0}>Kapalı (0 ms)</option>
              <option value={300}>Kısa Gecikme (300 ms)</option>
              <option value={500}>Orta Gecikme (500 ms)</option>
              <option value={800}>Uzun Gecikme (800 ms)</option>
            </select>
          </label>
        </article>

        {/* Ana Ekran ve Sık Kullanılanlar */}
        <article className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-5 flex flex-col gap-3">
          <h2 className="font-title text-title-md text-light-on-surface">
            Sık Kullanılanlar (Ana Ekran Kartları)
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Ret ve yardım kartları (Hayır, İstemiyorum, Dur, Yardım istiyorum, Mola istiyorum) her zaman erişilebilir kalır.
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-1 max-h-56 overflow-y-auto pr-1">
            {profile.cards.map((card) => (
              <label
                key={card.id}
                className="flex items-center gap-2 font-body text-body-md cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={frequentIds.has(card.id)}
                  onChange={() => toggleFrequentId(card.id)}
                  className="w-4 h-4 rounded border-2 border-light-primary text-light-primary focus:ring-0"
                />
                <span className="truncate">{card.label}</span>
              </label>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
