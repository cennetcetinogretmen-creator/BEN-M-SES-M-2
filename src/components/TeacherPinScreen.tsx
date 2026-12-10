import { useCallback, useEffect, useState } from 'react';

interface TeacherPinScreenProps {
  validPin: string;
  onSuccess: () => void;
  onBackToStudent: () => void;
}

export function TeacherPinScreen({
  validPin,
  onSuccess,
  onBackToStudent,
}: TeacherPinScreenProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const attemptSubmit = useCallback(
    (candidate: string) => {
      if (candidate === validPin) {
        setError(false);
        onSuccess();
      } else {
        setError(true);
        setPin('');
      }
    },
    [validPin, onSuccess],
  );

  const pressDigit = useCallback(
    (digit: string) => {
      setError(false);
      setPin((prev) => {
        if (prev.length >= 4) return prev;
        const next = prev + digit;
        if (next.length === 4) {
          setTimeout(() => attemptSubmit(next), 140);
        }
        return next;
      });
    },
    [attemptSubmit],
  );

  const clearPin = useCallback(() => {
    setPin('');
    setError(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        pressDigit(e.key);
      } else if (e.key === 'Backspace') {
        setPin((prev) => prev.slice(0, -1));
        setError(false);
      } else if (e.key === 'Escape') {
        clearPin();
      } else if (e.key === 'Enter') {
        attemptSubmit(pin);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pressDigit, clearPin, attemptSubmit, pin]);

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 md:p-8 max-w-2xl mx-auto gap-6">
      <header className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToStudent}
          className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-light-primary hover:bg-light-primary-container active:scale-[0.98] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
          <span className="font-label text-label-lg">Öğrenci Ekranına Dön</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="w-full max-w-md rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-6 md:p-8 flex flex-col items-center gap-6">
          <div className="w-14 h-14 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
              lock
            </span>
          </div>

          <div className="text-center flex flex-col gap-1">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Öğretmen Yönetici Girişi
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Öğrencinin ayarlara yanlışlıkla girmesini önlemek için 4 haneli öğretmen PIN kodunu girin.
            </p>
          </div>

          {/* PIN Göstergesi */}
          <div className="flex items-center justify-center gap-4 py-2" aria-label="PIN girişi">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={
                  idx < pin.length
                    ? 'w-5 h-5 rounded-full border-2 border-light-primary bg-light-primary transition-colors'
                    : 'w-5 h-5 rounded-full border-2 border-light-outline bg-light-surface-container transition-colors'
                }
              />
            ))}
          </div>

          {error && (
            <p role="alert" className="font-label text-label-md text-light-error text-center">
              Hatalı PIN kodu. Varsayılan öğretmen PIN: 1234
            </p>
          )}

          {/* Dokunmatik Tuş Takımı */}
          <div className="grid grid-cols-3 gap-3 w-full">
            {digits.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => pressDigit(d)}
                className="h-14 rounded-md border-2 border-light-outline-variant bg-light-surface-container-low hover:border-light-primary active:scale-[0.97] transition-transform font-headline text-headline-md text-light-on-surface cursor-pointer tabular-nums"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={clearPin}
              className="h-14 rounded-md border-2 border-light-outline-variant bg-light-surface-container text-light-on-surface-variant hover:border-light-primary font-label text-label-lg cursor-pointer"
            >
              Temizle
            </button>
            <button
              type="button"
              onClick={() => pressDigit('0')}
              className="h-14 rounded-md border-2 border-light-outline-variant bg-light-surface-container-low hover:border-light-primary active:scale-[0.97] transition-transform font-headline text-headline-md text-light-on-surface cursor-pointer tabular-nums"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => attemptSubmit(pin)}
              className="h-14 rounded-md border-2 border-light-primary bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg cursor-pointer"
            >
              Giriş
            </button>
          </div>

          <p className="font-label text-label-sm text-light-on-surface-variant">
            Varsayılan sınıf içi PIN:{' '}
            <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">1234</span>
          </p>
        </div>
      </main>
    </div>
  );
}
