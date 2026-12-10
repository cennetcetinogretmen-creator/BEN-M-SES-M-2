import { REFUSAL_BAR_ITEMS } from '../data/defaults';
import { MediaBox } from './MediaBox';

interface RefusalBarProps {
  activeCardId: string | null;
  onSpeak: (phrase: string, cardId: string) => void;
}

export function RefusalBar({ activeCardId, onSpeak }: RefusalBarProps) {
  return (
    <footer
      aria-label="Hızlı Ret ve Yardım"
      className="pt-4 border-t-2 border-light-outline-variant flex flex-col gap-3"
    >
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-stretch">
        {REFUSAL_BAR_ITEMS.map((item) => {
          const isActive = activeCardId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSpeak(item.phrase, item.id)}
              className={`h-full rounded-md border-2 p-2.5 flex flex-col items-center justify-between gap-2 active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                item.cardClass
              } ${isActive ? 'ring-4 ring-light-primary' : ''}`}
            >
              <MediaBox
                src={item.img}
                alt={item.label}
                mode="photo"
                icon={item.icon}
                iconSizeClass="text-[44px]"
                className="border-0"
              />
              <span className={`font-label ${item.labelClass} text-center`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </footer>
  );
}
