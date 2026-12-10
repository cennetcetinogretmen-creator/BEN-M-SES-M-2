import { AppState, CategoryId, CommunicationCard, StudentProfile } from '../types';

export const STORAGE_KEY = 'benim_sesim_state_v1';
export const LAST_PHRASE_KEY = 'benim_sesim_last_phrase';

export const LOCAL_ASSETS = {
  cat_temel_ihtiyaclar: '/src/assets/images/cat_temel_ihtiyaclar_1796905963036.jpg',
  cat_etkinlik_tercihler: '/src/assets/images/cat_etkinlik_tercihler_1796905963326.jpg',
  cat_iletisim_yardim: '/src/assets/images/cat_iletisim_yardim_1796905963574.jpg',
  su_istiyorum: '/src/assets/images/card_su_istiyorum_1796905961981.jpg',
  aciktim: '/src/assets/images/card_aciktim_1796905963347.jpg',
  tuvalet: '/src/assets/images/card_tuvalet_klozet_1796906151793.jpg',
  usudum: '/src/assets/images/card_usudum_cocuk_1796906151912.jpg',
  sicakladim: '/src/assets/images/card_sicakladim_cocuk_1796906150929.jpg',
  yardim_et: 'svg:yardim',
  hayir: 'svg:hayir',
  istemiyorum: 'svg:istemiyorum',
  dur: 'svg:dur',
  mola: '/src/assets/images/card_etkinlik_mola_1796906264132.jpg',
  muzik: '/src/assets/images/card_etkinlik_muzik_1796906264273.jpg',
  kitap: '/src/assets/images/card_etkinlik_kitap_1796906264831.jpg',
  resim: '/src/assets/images/card_etkinlik_resim_1796906265882.jpg',
  oyun: '/src/assets/images/card_etkinlik_oyun_1796906264754.jpg',
  disari: '/src/assets/images/card_etkinlik_disari_1796906264204.jpg',
  iyiyim: 'svg:iyiyim',
  merhaba: 'svg:merhaba',
  anlamadim: 'svg:anlamadim',
  avatar_ahmet: 'svg:avatar-ahmet',
  avatar_zeynep: 'svg:avatar-zeynep',
  avatar_mehmet: 'svg:avatar-mehmet',
};

export const CATEGORIES: {
  id: CategoryId;
  title: string;
  speakLabel: string;
  description: string;
  img: string;
  icon: string;
  borderHoverClass: string;
  focusRingClass: string;
}[] = [
  {
    id: 'temel',
    title: 'TEMEL İHTİYAÇLAR',
    speakLabel: 'Temel ihtiyaçlar',
    description: 'Su, yemek, tuvalet, dinlenme ve fiziksel ihtiyaçlar',
    img: LOCAL_ASSETS.cat_temel_ihtiyaclar,
    icon: 'water_drop',
    borderHoverClass: 'hover:border-light-primary',
    focusRingClass: 'focus-visible:ring-light-primary',
  },
  {
    id: 'etkinlik',
    title: 'ETKİNLİK VE TERCİHLER',
    speakLabel: 'Etkinlik ve tercihler',
    description: 'Mola, oyun, müzik, okuma ve sınıf etkinlikleri',
    img: LOCAL_ASSETS.cat_etkinlik_tercihler,
    icon: 'palette',
    borderHoverClass: 'hover:border-light-secondary',
    focusRingClass: 'focus-visible:ring-light-secondary',
  },
  {
    id: 'iletisim',
    title: 'İLETİŞİM VE YARDIM',
    speakLabel: 'İletişim ve yardım',
    description: 'Selamlaşma, yardım isteme ve duyguları ifade etme',
    img: LOCAL_ASSETS.cat_iletisim_yardim,
    icon: 'record_voice_over',
    borderHoverClass: 'hover:border-light-tertiary',
    focusRingClass: 'focus-visible:ring-light-tertiary',
  },
];

export const REFUSAL_BAR_ITEMS = [
  {
    id: 'ref-hayir',
    label: 'Hayır',
    phrase: 'Hayır, bunu istemiyorum.',
    img: LOCAL_ASSETS.hayir,
    icon: 'block',
    cardClass: 'bg-light-error-container text-light-on-error-container border-light-error',
    labelClass: 'text-label-lg',
  },
  {
    id: 'ref-istemiyorum',
    label: 'İstemiyorum',
    phrase: 'Bunu istemiyorum.',
    img: LOCAL_ASSETS.istemiyorum,
    icon: 'do_not_disturb_on',
    cardClass: 'bg-light-error-container text-light-on-error-container border-light-error',
    labelClass: 'text-label-lg',
  },
  {
    id: 'ref-dur',
    label: 'Dur',
    phrase: 'Durmanı istiyorum.',
    img: LOCAL_ASSETS.dur,
    icon: 'pan_tool',
    cardClass: 'bg-light-surface-container-lowest text-light-on-surface border-light-tertiary',
    labelClass: 'text-label-lg',
  },
  {
    id: 'ref-yardim',
    label: 'Yardım istiyorum',
    phrase: 'Yardım istiyorum.',
    img: LOCAL_ASSETS.yardim_et,
    icon: 'support_agent',
    cardClass: 'bg-light-surface-container-lowest text-light-on-surface border-light-primary',
    labelClass: 'text-label-md',
  },
  {
    id: 'ref-mola',
    label: 'Mola istiyorum',
    phrase: 'Mola vermek istiyorum.',
    img: LOCAL_ASSETS.mola,
    icon: 'free_breakfast',
    cardClass: 'bg-light-surface-container-lowest text-light-on-surface border-light-secondary',
    labelClass: 'text-label-md',
  },
];

export const PICTOGRAM_CHOICES: { icon: string; label: string }[] = [
  { icon: 'water_drop', label: 'Su' },
  { icon: 'restaurant', label: 'Yemek' },
  { icon: 'wc', label: 'Tuvalet' },
  { icon: 'support_agent', label: 'Yardım' },
  { icon: 'block', label: 'Hayır' },
  { icon: 'free_breakfast', label: 'Mola' },
  { icon: 'headphones', label: 'Kulaklık / Müzik' },
  { icon: 'menu_book', label: 'Kitap' },
  { icon: 'palette', label: 'Resim / Boyama' },
  { icon: 'sports_esports', label: 'Oyun' },
  { icon: 'bed', label: 'Dinlenme' },
  { icon: 'park', label: 'Bahçe / Dışarı' },
  { icon: 'sentiment_satisfied', label: 'İyiyim / Mutluyum' },
  { icon: 'help', label: 'Anlamadım' },
  { icon: 'waving_hand', label: 'Merhaba' },
  { icon: 'favorite', label: 'Teşekkürler' },
  { icon: 'ac_unit', label: 'Üşüdüm' },
  { icon: 'wb_sunny', label: 'Sıcakladım' },
];

export function createDefaultCards(): CommunicationCard[] {
  return [
    {
      id: 'f1',
      category: 'temel',
      label: 'Su istiyorum',
      phrase: 'Su istiyorum.',
      img: LOCAL_ASSETS.su_istiyorum,
      mode: 'photo',
      icon: 'water_drop',
      isFrequent: true,
    },
    {
      id: 'f2',
      category: 'temel',
      label: 'Acıktım',
      phrase: 'Acıktım, yemek istiyorum.',
      img: LOCAL_ASSETS.aciktim,
      mode: 'photo',
      icon: 'restaurant',
      isFrequent: true,
    },
    {
      id: 'f3',
      category: 'temel',
      label: 'Tuvalet',
      phrase: 'Tuvalete gitmek istiyorum.',
      img: LOCAL_ASSETS.tuvalet,
      mode: 'photo',
      icon: 'wc',
      isFrequent: true,
    },
    {
      id: 'f4',
      category: 'iletisim',
      label: 'Yardım',
      phrase: 'Yardım istiyorum.',
      img: LOCAL_ASSETS.yardim_et,
      mode: 'photo',
      icon: 'support_agent',
      isFrequent: true,
    },
    {
      id: 'f5',
      category: 'iletisim',
      label: 'Hayır',
      phrase: 'Hayır, bunu istemiyorum.',
      img: LOCAL_ASSETS.hayir,
      mode: 'photo',
      icon: 'block',
      isFrequent: true,
    },
    {
      id: 'f6',
      category: 'etkinlik',
      label: 'Mola',
      phrase: 'Mola vermek istiyorum.',
      img: LOCAL_ASSETS.mola,
      mode: 'photo',
      icon: 'free_breakfast',
      isFrequent: true,
    },
    {
      id: 't4',
      category: 'temel',
      label: 'Dinlenmek istiyorum',
      phrase: 'Biraz dinlenmek istiyorum.',
      mode: 'pictogram',
      icon: 'bed',
      isFrequent: false,
    },
    {
      id: 't5',
      category: 'temel',
      label: 'Üşüdüm',
      phrase: 'Üşüdüm, hırkamı giymek istiyorum.',
      img: LOCAL_ASSETS.usudum,
      mode: 'photo',
      icon: 'ac_unit',
      isFrequent: false,
    },
    {
      id: 't6',
      category: 'temel',
      label: 'Sıcakladım',
      phrase: 'Çok sıcakladım.',
      img: LOCAL_ASSETS.sicakladim,
      mode: 'photo',
      icon: 'wb_sunny',
      isFrequent: false,
    },
    {
      id: 'e2',
      category: 'etkinlik',
      label: 'Müzik dinle',
      phrase: 'Kulaklığımla müzik dinlemek istiyorum.',
      img: LOCAL_ASSETS.muzik,
      mode: 'photo',
      icon: 'headphones',
      isFrequent: false,
    },
    {
      id: 'e3',
      category: 'etkinlik',
      label: 'Kitap oku',
      phrase: 'Kitap okumak istiyorum.',
      img: LOCAL_ASSETS.kitap,
      mode: 'photo',
      icon: 'menu_book',
      isFrequent: false,
    },
    {
      id: 'e4',
      category: 'etkinlik',
      label: 'Resim yap',
      phrase: 'Resim yapmak istiyorum.',
      img: LOCAL_ASSETS.resim,
      mode: 'photo',
      icon: 'palette',
      isFrequent: false,
    },
    {
      id: 'e5',
      category: 'etkinlik',
      label: 'Oyun oyna',
      phrase: 'Oyun oynamak istiyorum.',
      img: LOCAL_ASSETS.oyun,
      mode: 'photo',
      icon: 'sports_esports',
      isFrequent: false,
    },
    {
      id: 'e6',
      category: 'etkinlik',
      label: 'Dışarı çık',
      phrase: 'Bahçeye çıkmak istiyorum.',
      img: LOCAL_ASSETS.disari,
      mode: 'photo',
      icon: 'park',
      isFrequent: false,
    },
    {
      id: 'i3',
      category: 'iletisim',
      label: 'Merhaba',
      phrase: 'Merhaba, nasılsın?',
      img: LOCAL_ASSETS.merhaba,
      mode: 'photo',
      icon: 'waving_hand',
      isFrequent: false,
    },
    {
      id: 'i4',
      category: 'iletisim',
      label: 'İyiyim',
      phrase: 'Bugün kendimi çok iyi hissediyorum.',
      img: LOCAL_ASSETS.iyiyim,
      mode: 'photo',
      icon: 'sentiment_satisfied',
      isFrequent: false,
    },
    {
      id: 'i5',
      category: 'iletisim',
      label: 'Anlamadım',
      phrase: 'Anlamadım, tekrar anlatır mısın?',
      img: LOCAL_ASSETS.anlamadim,
      mode: 'photo',
      icon: 'help',
      isFrequent: false,
    },
    {
      id: 'i6',
      category: 'iletisim',
      label: 'Teşekkür ederim',
      phrase: 'Çok teşekkür ederim.',
      mode: 'pictogram',
      icon: 'favorite',
      isFrequent: false,
    },
  ];
}

export function createDefaultProfiles(): StudentProfile[] {
  return [
    {
      id: 'p1',
      name: 'Ahmet K.',
      grade: '10. Sınıf',
      photo: LOCAL_ASSETS.avatar_ahmet,
      maxVisible: 12,
      cardSize: 'large',
      speechVolume: 1.0,
      touchDelayMs: 300,
      cards: createDefaultCards(),
    },
    {
      id: 'p2',
      name: 'Zeynep Y.',
      grade: '11. Sınıf',
      photo: LOCAL_ASSETS.avatar_zeynep,
      maxVisible: 6,
      cardSize: 'large',
      speechVolume: 0.9,
      touchDelayMs: 500,
      cards: createDefaultCards(),
    },
    {
      id: 'p3',
      name: 'Mehmet D.',
      grade: '9. Sınıf',
      photo: LOCAL_ASSETS.avatar_mehmet,
      maxVisible: 4,
      cardSize: 'xlarge',
      speechVolume: 1.0,
      touchDelayMs: 800,
      cards: createDefaultCards(),
    },
  ];
}

export const DEFAULT_APP_STATE: AppState = {
  activeProfileId: 'p1',
  teacherPin: '1234',
  profiles: createDefaultProfiles(),
};

function migrateLegacyCardImg(card: CommunicationCard): CommunicationCard {
  const defaultById = createDefaultCards().find((d) => d.id === card.id);
  const isBrokenGoogleUrl = (url?: string) =>
    Boolean(url && url.includes('lh3.googleusercontent.com/aida/'));
  const isOldToiletUrl = (url?: string) =>
    Boolean(url && url.includes('card_tuvalet_1796905965483.jpg'));
  const isOldMolaSvg = (url?: string) => url === 'svg:mola';

  const photoUpgradedIds = ['t5', 't6', 'e2', 'e3', 'e4', 'e5', 'e6'];
  const shouldUpgradeToPhoto =
    photoUpgradedIds.includes(card.id) && !card.customImg && !card.img;

  return {
    ...card,
    mode: shouldUpgradeToPhoto ? 'photo' : card.mode,
    img:
      isBrokenGoogleUrl(card.img) || isOldToiletUrl(card.img) || isOldMolaSvg(card.img)
        ? defaultById?.img
        : card.img || defaultById?.img,
    customImg: isBrokenGoogleUrl(card.customImg) ? undefined : card.customImg,
  };
}

function migrateLegacyProfilePhoto(id: string, photo?: string): string | undefined {
  if (photo && !photo.includes('lh3.googleusercontent.com/aida/')) {
    return photo;
  }
  if (id === 'p1') return LOCAL_ASSETS.avatar_ahmet;
  if (id === 'p2') return LOCAL_ASSETS.avatar_zeynep;
  if (id === 'p3') return LOCAL_ASSETS.avatar_mehmet;
  return undefined;
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        const hydratedProfiles: StudentProfile[] = parsed.profiles.map((p) => ({
          id: p.id,
          name: p.name,
          grade: p.grade || 'Özel Eğitim Öğrencisi',
          photo: migrateLegacyProfilePhoto(p.id, p.photo),
          maxVisible: typeof p.maxVisible === 'number' ? p.maxVisible : 12,
          cardSize: p.cardSize || 'large',
          speechVolume: typeof p.speechVolume === 'number' ? p.speechVolume : 1.0,
          touchDelayMs: typeof p.touchDelayMs === 'number' ? p.touchDelayMs : 300,
          cards:
            Array.isArray(p.cards) && p.cards.length > 0
              ? p.cards.map(migrateLegacyCardImg)
              : createDefaultCards(),
        }));
        return {
          activeProfileId: parsed.activeProfileId || hydratedProfiles[0].id,
          teacherPin: parsed.teacherPin || '1234',
          profiles: hydratedProfiles,
        };
      }
    }
  } catch {
    // ignore corrupted localStorage
  }
  return DEFAULT_APP_STATE;
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function getCategoryTitle(cat: CategoryId): string {
  return CATEGORIES.find((c) => c.id === cat)?.title || 'KATEGORİ';
}
