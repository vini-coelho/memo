import { FlashCard } from "./flashcard";

export interface Deck {
  id: string;
  name: string;
  cards: Record<string, FlashCard>;
}