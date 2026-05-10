import { createContext, useContext, useState, type ReactNode } from 'react';

export interface AnalyzerCards {
  structure: boolean;
  basicInfo: boolean;
  bondTypes: boolean;
  physicalProps: boolean;
  electronegativity: boolean;
  acidBase: boolean;
  functionalGroups: boolean;
  intermolecularForces: boolean;
  chirality: boolean;
  estimatedProperties: boolean;
  drugLikeness: boolean;
  spectroscopy: boolean;
  vsepr: boolean;
  synthesis: boolean;
}

const DEFAULT_CARDS: AnalyzerCards = {
  structure: true,
  basicInfo: true,
  bondTypes: true,
  physicalProps: true,
  electronegativity: true,
  acidBase: true,
  functionalGroups: true,
  intermolecularForces: true,
  chirality: true,
  estimatedProperties: true,
  drugLikeness: true,
  spectroscopy: true,
  vsepr: true,
  synthesis: true,
};

const STORAGE_KEY = 'chemlab-analyzer-cards';

interface SettingsContextType {
  cards: AnalyzerCards;
  setCard: (key: keyof AnalyzerCards, value: boolean) => void;
  resetCards: () => void;
}

const SettingsContext = createContext<SettingsContextType>({
  cards: DEFAULT_CARDS,
  setCard: () => {},
  resetCards: () => {},
});

export function AnalyzerSettingsProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useState<AnalyzerCards>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_CARDS, ...JSON.parse(saved) } : DEFAULT_CARDS;
    } catch {
      return DEFAULT_CARDS;
    }
  });

  function setCard(key: keyof AnalyzerCards, value: boolean) {
    setCards(prev => {
      const next = { ...prev, [key]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  function resetCards() {
    setCards(DEFAULT_CARDS);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <SettingsContext.Provider value={{ cards, setCard, resetCards }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useAnalyzerSettings() {
  return useContext(SettingsContext);
}
