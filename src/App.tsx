import { useCallback, useEffect, useRef, useState } from 'react';
import { AddCardScreen } from './components/AddCardScreen';
import { CardEditScreen } from './components/CardEditScreen';
import { CategoryScreen } from './components/CategoryScreen';
import { HomeScreen } from './components/HomeScreen';
import { PersonalizationScreen } from './components/PersonalizationScreen';
import { ProfileSelectionScreen } from './components/ProfileSelectionScreen';
import { TeacherPanelScreen } from './components/TeacherPanelScreen';
import { TeacherPinScreen } from './components/TeacherPinScreen';
import {
  createDefaultCards,
  LAST_PHRASE_KEY,
  loadAppState,
  saveAppState,
} from './data/defaults';
import { AppScreen, AppState, CommunicationCard, StudentProfile } from './types';
import { speakTurkish, stopSpeech } from './utils/speech';

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => loadAppState());
  const [screen, setScreen] = useState<AppScreen>({ name: 'home' });

  const [lastPhrase, setLastPhrase] = useState<string>(() => {
    try {
      return localStorage.getItem(LAST_PHRASE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [bannerText, setBannerText] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const lastTapRef = useRef<number>(0);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;
  }, []);

  const activeProfile =
    appState.profiles.find((p) => p.id === appState.activeProfileId) ||
    appState.profiles[0];

  const handleSpeak = useCallback(
    (phrase: string, cardId?: string) => {
      const delay = activeProfile?.touchDelayMs ?? 300;
      const now = Date.now();
      if (now - lastTapRef.current < delay) return;
      lastTapRef.current = now;

      setLastPhrase(phrase);
      try {
        localStorage.setItem(LAST_PHRASE_KEY, phrase);
      } catch {
        // ignore
      }
      if (cardId) setActiveCardId(cardId);

      setBannerText(phrase);
      setIsSpeaking(true);

      speakTurkish(phrase, activeProfile?.speechVolume ?? 1.0, () => {
        setIsSpeaking(false);
      });
    },
    [activeProfile],
  );

  const handleReplay = useCallback(() => {
    if (lastPhrase) {
      handleSpeak(lastPhrase);
    }
  }, [lastPhrase, handleSpeak]);

  const handleStopSpeech = useCallback(() => {
    stopSpeech();
    setIsSpeaking(false);
  }, []);

  const handleSelectProfile = (profileId: string) => {
    setAppState((prev) => ({ ...prev, activeProfileId: profileId }));
    setActiveCardId(null);
    setBannerText(null);
    setScreen({ name: 'home' });
  };

  const handleAddProfile = (name: string, grade: string) => {
    const newProfile: StudentProfile = {
      id: `p_${Date.now()}`,
      name,
      grade,
      maxVisible: 12,
      cardSize: 'large',
      speechVolume: 1.0,
      touchDelayMs: 300,
      cards: createDefaultCards(),
    };
    setAppState((prev) => ({
      ...prev,
      activeProfileId: newProfile.id,
      profiles: [...prev.profiles, newProfile],
    }));
  };

  const handleUpdatePin = (newPin: string) => {
    setAppState((prev) => ({ ...prev, teacherPin: newPin }));
  };

  const updateActiveProfile = (updater: (p: StudentProfile) => StudentProfile) => {
    setAppState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === activeProfile.id ? updater(p) : p,
      ),
    }));
  };

  const handleToggleFrequent = (cardId: string) => {
    updateActiveProfile((p) => ({
      ...p,
      cards: p.cards.map((c) =>
        c.id === cardId ? { ...c, isFrequent: !c.isFrequent } : c,
      ),
    }));
  };

  const handleDeleteCard = (cardId: string) => {
    updateActiveProfile((p) => ({
      ...p,
      cards: p.cards.filter((c) => c.id !== cardId),
    }));
  };

  const handleSaveCard = (updatedCard: CommunicationCard) => {
    updateActiveProfile((p) => ({
      ...p,
      cards: p.cards.map((c) => (c.id === updatedCard.id ? updatedCard : c)),
    }));
  };

  const handleCreateCard = (newCard: CommunicationCard) => {
    updateActiveProfile((p) => ({
      ...p,
      cards: [...p.cards, newCard],
    }));
  };

  const handleSavePersonalization = (updatedProfile: StudentProfile) => {
    setAppState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === updatedProfile.id ? updatedProfile : p,
      ),
    }));
  };

  if (screen.name === 'profiles') {
    return (
      <ProfileSelectionScreen
        profiles={appState.profiles}
        activeProfileId={activeProfile.id}
        onSelectProfile={handleSelectProfile}
        onGoHome={() => setScreen({ name: 'home' })}
        onOpenTeacherPin={() => setScreen({ name: 'teacher-pin' })}
      />
    );
  }

  if (screen.name === 'teacher-pin') {
    return (
      <TeacherPinScreen
        validPin={appState.teacherPin}
        onSuccess={() => setScreen({ name: 'teacher-panel' })}
        onBackToStudent={() => setScreen({ name: 'home' })}
      />
    );
  }

  if (screen.name === 'teacher-panel') {
    return (
      <TeacherPanelScreen
        profiles={appState.profiles}
        activeProfile={activeProfile}
        teacherPin={appState.teacherPin}
        onSelectProfile={(id) =>
          setAppState((prev) => ({ ...prev, activeProfileId: id }))
        }
        onAddProfile={handleAddProfile}
        onUpdatePin={handleUpdatePin}
        onToggleFrequent={handleToggleFrequent}
        onDeleteCard={handleDeleteCard}
        onOpenPersonalization={() => setScreen({ name: 'personalization' })}
        onOpenAddCard={() => setScreen({ name: 'add-card' })}
        onOpenEditCard={(cardId) => setScreen({ name: 'edit-card', cardId })}
        onBackToStudent={() => setScreen({ name: 'home' })}
      />
    );
  }

  if (screen.name === 'personalization') {
    return (
      <PersonalizationScreen
        key={activeProfile.id}
        profile={activeProfile}
        onSave={handleSavePersonalization}
        onBackToPanel={() => setScreen({ name: 'teacher-panel' })}
      />
    );
  }

  if (screen.name === 'edit-card') {
    const targetCard =
      activeProfile.cards.find((c) => c.id === screen.cardId) ||
      activeProfile.cards[0];
    if (!targetCard) {
      return (
        <TeacherPanelScreen
          profiles={appState.profiles}
          activeProfile={activeProfile}
          teacherPin={appState.teacherPin}
          onSelectProfile={(id) =>
            setAppState((prev) => ({ ...prev, activeProfileId: id }))
          }
          onAddProfile={handleAddProfile}
          onUpdatePin={handleUpdatePin}
          onToggleFrequent={handleToggleFrequent}
          onDeleteCard={handleDeleteCard}
          onOpenPersonalization={() => setScreen({ name: 'personalization' })}
          onOpenAddCard={() => setScreen({ name: 'add-card' })}
          onOpenEditCard={(cardId) => setScreen({ name: 'edit-card', cardId })}
          onBackToStudent={() => setScreen({ name: 'home' })}
        />
      );
    }
    return (
      <CardEditScreen
        key={targetCard.id}
        card={targetCard}
        speechVolume={activeProfile.speechVolume}
        onSave={handleSaveCard}
        onBackToPanel={() => setScreen({ name: 'teacher-panel' })}
      />
    );
  }

  if (screen.name === 'add-card') {
    return (
      <AddCardScreen
        speechVolume={activeProfile.speechVolume}
        onCreateCard={handleCreateCard}
        onBackToPanel={() => setScreen({ name: 'teacher-panel' })}
      />
    );
  }

  if (screen.name === 'category') {
    return (
      <CategoryScreen
        profile={activeProfile}
        categoryId={screen.categoryId}
        lastPhrase={lastPhrase}
        bannerText={bannerText}
        isSpeaking={isSpeaking}
        activeCardId={activeCardId}
        onSpeak={handleSpeak}
        onReplay={handleReplay}
        onStopSpeech={handleStopSpeech}
        onGoHome={() => setScreen({ name: 'home' })}
        onOpenTeacherPin={() => setScreen({ name: 'teacher-pin' })}
      />
    );
  }

  return (
    <HomeScreen
      profile={activeProfile}
      lastPhrase={lastPhrase}
      bannerText={bannerText}
      isSpeaking={isSpeaking}
      activeCardId={activeCardId}
      onSpeak={handleSpeak}
      onReplay={handleReplay}
      onStopSpeech={handleStopSpeech}
      onOpenCategory={(categoryId) => setScreen({ name: 'category', categoryId })}
      onOpenProfiles={() => setScreen({ name: 'profiles' })}
      onOpenTeacherPin={() => setScreen({ name: 'teacher-pin' })}
    />
  );
}
