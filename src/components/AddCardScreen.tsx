import { useState } from 'react';
import { CATEGORIES, PICTOGRAM_CHOICES } from '../data/defaults';
import { CardVisualMode, CategoryId, CommunicationCard } from '../types';
import { speakTurkish } from '../utils/speech';
import { MediaBox } from './MediaBox';

interface AddCardScreenProps {
  speechVolume: number;
  onCreateCard: (newCard: CommunicationCard) => void;
  onBackToPanel: () => void;
}

export function AddCardScreen({
  speechVolume,
  onCreateCard,
  onBackToPanel,
}: AddCardScreenProps) {
  const [category, setCategory] = useState<CategoryId>('temel');
  const [label, setLabel] = useState('');
  const [phrase, setPhrase] = useState('');
  const [mode, setMode] = useState<CardVisualMode>('photo');
  const [icon, setIcon] = useState('headphones');
  const [customImg, setCustomImg] = useState('');
  const [isFrequent, setIsFrequent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [addedMsg, setAddedMsg] = useState(false);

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

  const handleCreate = () => {
    const trimmedLabel = label.trim();
    const trimmedPhrase = phrase.trim() || trimmedLabel;
    if (!trimmedLabel) {
      setErrorMsg('Lütfen kart için kısa bir Türkçe etiket girin.');
      return;
    }
    setErrorMsg(null);
    const newCard: CommunicationCard = {
      id: `card_${Date.now()}`,
      category,
      label: trimmedLabel,
      phrase: trimmedPhrase,
      customImg: customImg || undefined,
      mode: customImg ? mode : 'pictogram',
      icon,
      isFrequent,
    };
    onCreateCard(newCard);
    setAddedMsg(true);
    setLabel('');
    setPhrase('');
    setCustomImg('');
    setIsFrequent(false);
    setTimeout(() => setAddedMsg(false), 2600);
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
            Yeni İletişim Kartı Ekle
          </h1>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-light-primary hover:bg-light-primary-container active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add_circle
          </span>
          <span className="font-label text-label-lg">Kartı Oluştur</span>
        </button>
      </header>

      {addedMsg && (
        <div
          role="status"
          className="flex items-center gap-2 px-4 py-3 rounded-md bg-success text-on-success"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            check_circle
          </span>
          <span className="font-label text-label-lg">
            Yeni iletişim kartı öğrencinin listesine eklendi.
          </span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="flex items-center gap-2 px-4 py-3 rounded-md bg-light-error-container text-light-on-error-container border-2 border-light-error"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            error
          </span>
          <span className="font-label text-label-lg">{errorMsg}</span>
        </div>
      )}

      <main className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Kategori Seçin</span>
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
              Görünen Kısa Etiket
            </span>
            <input
              type="text"
              placeholder="Örn: Kulaklık"
              value={label}
              onChange={(e) => {
                setLabel(e.target.value);
                setErrorMsg(null);
              }}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            />
          </label>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface">
            Seslendirilecek Tam Türkçe Cümle
          </span>
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="Örn: Gürültü önleyici kulaklığımı takmak istiyorum."
              value={phrase}
              onChange={(e) => setPhrase(e.target.value)}
              className="flex-1 min-w-[240px] px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            />
            <button
              type="button"
              onClick={() => speakTurkish(phrase || label, speechVolume)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant hover:border-light-primary active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                volume_up
              </span>
              <span className="font-label text-label-lg">Önizle</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          <div className="flex flex-col gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Tanıdık Nesne Fotoğrafı Yükle
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="px-3.5 py-2.5 rounded bg-light-surface-container-low border-2 border-light-outline-variant font-body text-body-md"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Veya Piktogram Simgesi Seçin
              </span>
              <div className="grid grid-cols-6 gap-2 p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant">
                {PICTOGRAM_CHOICES.map((choice) => (
                  <button
                    key={choice.icon}
                    type="button"
                    title={choice.label}
                    onClick={() => {
                      setIcon(choice.icon);
                      if (!customImg) setMode('pictogram');
                    }}
                    className={`h-10 rounded flex items-center justify-center border-2 cursor-pointer ${
                      icon === choice.icon
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:border-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {choice.icon}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Kart Önizlemesi
            </span>
            <div className="w-48 rounded-md bg-light-surface-container-lowest border-2 border-light-primary p-3 flex flex-col items-center gap-2">
              <MediaBox
                src={customImg}
                alt={label || 'Yeni kart'}
                mode={customImg ? 'photo' : 'pictogram'}
                icon={icon}
                iconSizeClass="text-[52px]"
              />
              <span className="font-title text-title-md text-light-on-surface text-center truncate w-full">
                {label || 'Yeni Kart'}
              </span>
            </div>
          </div>
        </div>

        <label className="flex items-center justify-between gap-4 p-4 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
          <div>
            <span className="font-label text-label-lg text-light-on-surface block">
              Sık Kullandıklarım Bölümüne Sabitle
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Ana ekranda hızlı erişim kartı olarak görünür.
            </span>
          </div>
          <input
            type="checkbox"
            checked={isFrequent}
            onChange={(e) => setIsFrequent(e.target.checked)}
            className="w-5 h-5 rounded border-2 border-light-primary text-light-primary focus:ring-0"
          />
        </label>
      </main>
    </div>
  );
}
