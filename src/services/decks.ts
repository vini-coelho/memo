"use client";
import { ref, get, set, serverTimestamp } from "firebase/database";
import { database } from "./firebase";
import { Deck } from "@/entities/deck";
import { FlashCard } from "@/entities/flashcard";
import { v4 as uuidv4 } from "uuid";

export async function getDecks() {
  const databaseRef = ref(database, "decks");
  const snapshot = await get(databaseRef);
  const decks = snapshot.val() as Record<string, Deck>;
  return Object.values(decks);
}

export async function getDeck(deckId: string) {
  const databaseRef = ref(database, `decks/${deckId}`);
  const snapshot = await get(databaseRef);
  const deck = snapshot.val() as Deck;
  return deck;
}

export async function createFlashCard(flashCard: Omit<FlashCard, "id"> & { id?: string }) {
  const { deckId, id: flashCardId } = flashCard;
  const id = flashCardId || uuidv4();
  const databaseRef = ref(database, `decks/${deckId}/cards/${id}`);
  await set(databaseRef, {
    ...flashCard,
    id,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return id;
}
