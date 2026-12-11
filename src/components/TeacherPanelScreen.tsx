import { useState } from 'react';
import { CATEGORIES, getCategoryTitle } from '../data/defaults';
import { CategoryId, CommunicationCard, StudentProfile } from '../types';
import { speakTurkish } from '../utils/speech';
import { MediaBox } from './MediaBox';

interface TeacherPanelScreenProps {
  profiles: StudentProfile[];
  activeProfile: StudentProfile;
  teacherPin: string;
  onSelectProfile: (profileId: string) => void;
  onAddProfile: (name: string, grade: string) => void;
  onUpdatePin: (newPin: string) => void;
  onToggleFrequent: (cardId: string) => void;
  onDeleteCard: (cardId: string) => void;
  onOpenPersonalization: () => void;
  onOpenAddCard: () => void;
  onOpenEditCard: (cardId: string) => void;
  onBackToStudent: () => void;
}

export function TeacherPanelScreen({
  profiles,
  activeProfile,
  teacherPin,
  onSelectProfile,
  onAddProfile,
  onUpdatePin,
  onToggleFrequent,
  onDeleteCard,
  onOpenPersonalization,
  onOpenAddCard,
  onOpenEditCard,
  onBackToStudent,
}: TeacherPanelScreenProps) {
  const [filterCat, setFilterCat] = useState<'all' | CategoryId>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [showNewProfile, setShowNewProfile] = useState(false);
  const [newName, setNewName] = useState('');
  const [newGrade, setNewGrade] = useState('');

  const [showPinForm, setShowPinForm] = useState(false);
  const [newPin, setNewPin] = useState(teacherPin);
  const [pinMsg, setPinMsg] = useState<string | null>(null);

  const filteredCards: CommunicationCard[] =
    filterCat === 'all'
      ? activeProfile.cards
      : activeProfile.cards.filter((c) => c.category === filterCat);

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddProfile(newName.trim(), newGrade.trim() || 'Özel Eğitim Öğrencisi');
    setNewName('');
    setNewGrade('');
    setShowNewProfile(false);
  };

  const handleSavePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(newPin)) {
      setPinMsg('PIN kodu 4 rakamdan oluşmalıdır.');
      return;
    }
    onUpdatePin(newPin);
    setPinMsg('Öğretmen PIN kodu güncellendi.');
    setTimeout(() => {
      setPinMsg(null);
      setShowPinForm(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen flex flex-col p-6 md:p-8 max-w-6xl mx-auto gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-light-outline-variant">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToStudent}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant hover:border-light-primary active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
              arrow_back
            </span>
            <span className="font-label text-label-lg">Öğrenci Ekranı</span>
          </button>
          <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface">
            Öğretmen Paneli
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
              Aktif Öğrenci:
            </span>
            <select
              value={activeProfile.id}
              onChange={(e) => onSelectProfile(e.target.value)}
              className="px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            >
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.grade})
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onOpenAddCard}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-light-primary hover:bg-light-primary-container active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add_circle
            </span>
            <span className="font-label text-label-lg">Yeni Kart Ekle</span>
          </button>
        </div>
      </header>

      {/* Hızlı Yönetim Kartları */}
      <section aria-label="Yönetim Seçenekleri" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          type="button"
          onClick={onOpenPersonalization}
          className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant hover:border-light-primary p-5 flex items-start gap-4 text-left cursor-pointer transition-colors"
        >
          <div className="w-12 h-12 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              tune
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-light-on-surface">
              Öğrenci Kişiselleştirme
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              {activeProfile.maxVisible} kart düzeni · %{Math.round(activeProfile.speechVolume * 100)} ses · {activeProfile.touchDelayMs} ms gecikme
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setShowNewProfile((v) => !v);
            setShowPinForm(false);
          }}
          className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant hover:border-light-secondary p-5 flex items-start gap-4 text-left cursor-pointer transition-colors"
        >
          <div className="w-12 h-12 rounded-md bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              person_add
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-light-on-surface">
              Yeni Öğrenci Profili
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Sınıfa yeni öğrenci ekle ({profiles.length} kayıtlı profil)
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setShowPinForm((v) => !v);
            setShowNewProfile(false);
          }}
          className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant hover:border-light-tertiary p-5 flex items-start gap-4 text-left cursor-pointer transition-colors"
        >
          <div className="w-12 h-12 rounded-md bg-light-tertiary text-light-on-tertiary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              pin
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-light-on-surface">
              Öğretmen PIN Kodu
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              4 haneli yönetici erişim kodunu güncelle
            </span>
          </div>
        </button>
      </section>

      {showNewProfile && (
        <form
          onSubmit={handleCreateProfile}
          className="rounded-md bg-light-surface-container-lowest border-2 border-light-secondary p-5 flex flex-wrap items-end gap-4"
        >
          <label className="flex-1 min-w-[200px] flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Öğrenci Adı</span>
            <input
              type="text"
              required
              placeholder="Örn: Elif T."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            />
          </label>
          <label className="flex-1 min-w-[180px] flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Sınıf / Grup</span>
            <input
              type="text"
              placeholder="Örn: 8. Sınıf"
              value={newGrade}
              onChange={(e) => setNewGrade(e.target.value)}
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-body text-body-md"
            />
          </label>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
            >
              Profili Oluştur
            </button>
            <button
              type="button"
              onClick={() => setShowNewProfile(false)}
              className="px-4 py-2.5 rounded-md border-2 border-light-outline-variant bg-light-surface-container-low font-label text-label-md cursor-pointer"
            >
              İptal
            </button>
          </div>
        </form>
      )}

      {showPinForm && (
        <form
          onSubmit={handleSavePin}
          className="rounded-md bg-light-surface-container-lowest border-2 border-light-tertiary p-5 flex flex-wrap items-end gap-4"
        >
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Yeni 4 Haneli PIN Kodu
            </span>
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={newPin}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
              className="w-40 px-3.5 py-2.5 rounded bg-light-surface-container-lowest border-2 border-light-outline-variant focus:border-light-primary focus:ring-0 font-mono text-title-md tracking-widest tabular-nums"
            />
          </label>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
            >
              PIN Kaydet
            </button>
            <button
              type="button"
              onClick={() => setShowPinForm(false)}
              className="px-4 py-2.5 rounded-md border-2 border-light-outline-variant bg-light-surface-container-low font-label text-label-md cursor-pointer"
            >
              Kapat
            </button>
          </div>
          {pinMsg && <span className="font-label text-label-md text-success">{pinMsg}</span>}
        </form>
      )}

      {/* İletişim Kartları Listesi */}
      <section aria-label="İletişim Kartları" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            {activeProfile.name} — İletişim Kartları ({filteredCards.length})
          </h2>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-light-surface-container rounded-md border border-light-outline-variant">
            <button
              type="button"
              onClick={() => setFilterCat('all')}
              className={`px-3.5 py-2 rounded font-label text-label-md cursor-pointer whitespace-nowrap ${
                filterCat === 'all'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Tümü
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilterCat(cat.id)}
                className={`px-3.5 py-2 rounded font-label text-label-md cursor-pointer whitespace-nowrap ${
                  filterCat === cat.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {cat.speakLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCards.map((card) => (
            <article
              key={card.id}
              className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-4 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-24 shrink-0">
                  <MediaBox
                    src={card.customImg || card.img}
                    alt={card.label}
                    mode={card.mode}
                    icon={card.icon}
                    iconSizeClass="text-[36px]"
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {getCategoryTitle(card.category)} · {card.mode === 'pictogram' ? 'Piktogram' : 'Fotoğraf'}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface truncate">
                    {card.label}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                    “{card.phrase}”
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onToggleFrequent(card.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded border font-label text-label-sm cursor-pointer ${
                    card.isFrequent
                      ? 'bg-light-surface-variant border-light-primary text-light-primary'
                      : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    {card.isFrequent ? 'star' : 'star_outline'}
                  </span>
                  <span>{card.isFrequent ? 'Ana Ekranda' : 'Sabitle'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakTurkish(card.phrase, activeProfile.speechVolume)}
                    title="Seslendirmeyi dinle"
                    aria-label={`${card.label} seslendir`}
                    className="p-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      volume_up
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenEditCard(card.id)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded border-2 border-light-primary bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      edit
                    </span>
                    <span>Düzenle</span>
                  </button>

                  {confirmDeleteId === card.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteCard(card.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-2 rounded bg-light-error text-light-on-error font-label text-label-sm cursor-pointer"
                      >
                        Sil
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-2 rounded border border-light-outline-variant font-label text-label-sm cursor-pointer"
                      >
                        İptal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(card.id)}
                      title="Kartı sil"
                      aria-label={`${card.label} kartını sil`}
                      className="p-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-error hover:border-light-error cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="pt-4 border-t border-light-outline-variant text-center font-label text-label-sm text-light-on-surface-variant">
        Benim Sesim · Uygulama Sahibi: Cennet Çetin Koca — Özel Eğitim Öğretmeni
      </footer>
    </div>
  );
}
