interface SpeechBannerProps {
  text: string | null;
  isSpeaking: boolean;
  onStop: () => void;
}

export function SpeechBanner({ text, isSpeaking, onStop }: SpeechBannerProps) {
  if (!text) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-between gap-3 px-5 py-3 rounded-md bg-light-primary text-light-on-primary"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
          graphic_eq
        </span>
        <span className="font-title text-title-md truncate">{text}</span>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="font-label text-label-md whitespace-nowrap">
          {isSpeaking ? 'Seslendiriliyor' : 'Seslendirildi'}
        </span>
        {isSpeaking && (
          <button
            type="button"
            onClick={onStop}
            aria-label="Seslendirmeyi durdur"
            className="px-2.5 py-1 rounded bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90 whitespace-nowrap"
          >
            Durdur
          </button>
        )}
      </div>
    </div>
  );
}
