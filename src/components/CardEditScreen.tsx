import { useState } from 'react';
import { CATEGORIES, PICTOGRAM_CHOICES } from '../data/defaults';
import { CardVisualMode, CategoryId, CommunicationCard } from '../types';
import { speakTurkish } from '../utils/speech';
import { MediaBox } from './MediaBox';

interface CardEditScreenProps {
  card: CommunicationCard;
  speechVolume: number;
  onSave: (updatedCard: CommunicationCard) => void;
  onBackToPanel: () => void;
}

export function CardEditScreen({
  card,
  speechVolume,
  onSave,
  onBackToPanel,
}: CardEditScreenProps) {
  const [label, setLabel] = useState(card.label);
  const [phrase, setPhrase] = useState(card.phrase);
  const [category, setCategory] = useState<CategoryId>(card.category);
  const [mode, setMode] = useState<CardVisualMode>(card.mode);
  const [icon, setIcon] = useState(card.icon || 'restaurant');
  const [customImg, setCustomImg] = useState(card.customImg || '');
  const [isFrequent, setIsFrequent] = useState(card.isFrequent);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleUpload = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (r) => {
      if (typeof r.target?.result === 'string') {
        setCustomImg(r.target.result);
        setMode('photo');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const updated: CommunicationCard = {
      ...card,
      category,
      label: label.trim() || card.label,
      phrase: phrase.trim() || label.trim() || card.phrase,
      mode,
      icon,
      customImg: customImg || undefined,
      isFrequent,
    };
    onSave(updated);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col p-6 md:p-8 max-w-4xl mx-auto gap-6">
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
            Kart Düzenleme
          </h1>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-light-primary hover:bg-light-primary-container active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            save
          </span>
          <span className="font-label text-label-lg">Kartı Kaydet</span>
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
          <span className="font-label text-label-lg">Kart değişiklikleri kaydedildi.</span>
        </div>
      )}

      <main className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Sol: Kart Önizleme */}
        <section className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-6 flex flex-col items-center gap-4">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Öğrenci Ekranı Önizlemesi
          </span>
          <div className="w-64 rounded-md bg-light-surface-container-lowest border-2 border-light-primary p-4 flex flex-col items-center gap-3">
            <MediaBox
              src={customImg || card.img}
              alt={label || 'Önizleme'}
              mode={mode}
              icon={icon}
              iconSizeClass="text-[72px]"
            />
            <span className="font-title text-title-lg text-light-on-surface text-center text-balance">
              {label || 'Kart Etiketi'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => speakTurkish(phrase || label, speechVolume)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant hover:border-light-primary active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
              volume_up
            </span>
            <span className="font-label text-label-lg">Seslendirmeyi Önizle</span>
          </button>
        </section>

        {/* Sağ: Düzenleme Formu */}
        <section className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Kategori</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryId)}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Görünen Türkçe Etiket
            </span>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Seslendirilecek Tam Türkçe Cümle
            </span>
            <textarea
              rows={2}
              value={phrase}
              onChange={(e) => setPhrase(e.target.value)}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Görsel Türü</span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode('photo')}
                className={
                  mode === 'photo'
                    ? 'px-4 py-2.5 rounded border-2 border-light-primary bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer'
                    : 'px-4 py-2.5 rounded border-2 border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md cursor-pointer'
                }
              >
                Gerçek Fotoğraf
              </button>
              <button
                type="button"
                onClick={() => setMode('pictogram')}
                className={
                  mode === 'pictogram'
                    ? 'px-4 py-2.5 rounded border-2 border-light-primary bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer'
                    : 'px-4 py-2.5 rounded border-2 border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md cursor-pointer'
                }
              >
                Piktogram
              </button>
            </div>
          </div>

          {mode === 'pictogram' ? (
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Piktogram Simgesi Seç
              </span>
              <div className="grid grid-cols-6 gap-2 p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant">
                {PICTOGRAM_CHOICES.map((choice) => (
                  <button
                    key={choice.icon}
                    type="button"
                    title={choice.label}
                    onClick={() => setIcon(choice.icon)}
                    className={`h-11 rounded flex items-center justify-center border-2 cursor-pointer ${
                      icon === choice.icon
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:border-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {choice.icon}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Cihazdan Fotoğraf Yükle
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="px-3 py-2 rounded bg-light-surface-container-low border-2 border-light-outline-variant font-body text-body-md"
              />
            </label>
          )}

          <label className="flex items-center justify-between gap-4 p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <span className="font-label text-label-md text-light-on-surface">
              Ana Ekranda (Sık Kullandıklarım) Göster
            </span>
            <input
              type="checkbox"
              checked={isFrequent}
              onChange={(e) => setIsFrequent(e.target.checked)}
              className="w-5 h-5 rounded border-2 border-light-primary text-light-primary focus:ring-0"
            />
          </label>
        </section>
      </main>
    </div>
  );
}
