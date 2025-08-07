"use client";
import { createContext, useEffect, useState } from "react";
import { Deck } from "@/entities/deck";
import { getDecks } from "@/services/decks";

interface GlobalContextData {
  isLoading: boolean;
  decks: Deck[];
  currentDeck: Deck | null;
}

export const GlobalContext = createContext<GlobalContextData>(
  {} as GlobalContextData
);

interface Props {
  children: React.ReactNode;
}

export function GlobalContextProvider({ children }: Props) {
  const [isLoading, setIsLoading] = useState(true);
  const [decks, setDecks] = useState<Deck[]>([]);
  const [currentDeck, setCurrentDeck] = useState<Deck | null>(null);

  useEffect(() => {
    async function fetchDecks() {
      try {
        const fetchedDecks = await getDecks();
        setDecks(fetchedDecks);
        setCurrentDeck(fetchedDecks[0] || null);
      } catch (error) {
        console.error("Error fetching decks:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchDecks();
  }, []);

  return (
    <GlobalContext.Provider value={{ isLoading, decks, currentDeck }}>
      {children}
    </GlobalContext.Provider>
  );
}
