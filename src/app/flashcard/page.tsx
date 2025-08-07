"use client";
import { useState } from "react";
import { LuPencil } from "react-icons/lu"

import FlashCard from "@/components/FlashCard";
import { useGlobal } from "@/hooks/useGlobal";
import Loader from "@/components/Loader";
import Link from "next/link";

export default function FlashCards() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const { currentDeck } = useGlobal();

  const shuffledCards = Object.keys(currentDeck?.cards || {}).sort(
    () => Math.random() - 0.5
  );

  function handleCardClick() {
    if (!currentDeck) return;
    if (isFlipped) {
      setCurrentCardIndex(
        (currentCardIndex + 1) % Object.keys(currentDeck.cards).length
      );
    }
    setIsFlipped(!isFlipped);
  }

  if (!currentDeck)
    return (
      <div className="font-sans bg-main flex flex-col items-center justify-center min-h-screen p-8 sm:p-20">
        <Loader />
      </div>
    );  

  return (
    <div className="font-sans bg-main flex flex-col justify-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-4xl font-bold tracking-tight text-light self-center flex items-center gap-2">
        {currentDeck.name} 
        <Link className="text-light hover:cursor-pointer hover:text-accent transition-colors" href={`/add-flashcard`}>
          <LuPencil />
        </Link>
      </h1>
      <main className="flex flex-col items-center w-full gap-8">
        <span className="text-light text-lg">
          {currentCardIndex + 1}/
          {currentDeck.cards ? Object.keys(currentDeck.cards).length : 0} cards
        </span>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-accent h-2.5 rounded-full transition-width ease-in-out duration-500"
            style={{
              width: `${
                ((currentCardIndex + 1) /
                  (currentDeck.cards
                    ? Object.keys(currentDeck.cards).length
                    : 1)) *
                100
              }%`,
            }}
          ></div>
        </div>
        <div className="w-full max-w-[600px]">
          <FlashCard
            onClick={handleCardClick}
            isFlipped={isFlipped}
            frontText={
              currentDeck.cards[shuffledCards[currentCardIndex]].question
            }
            backText={currentDeck.cards[shuffledCards[currentCardIndex]].answer}
          />
        </div>
      </main>
    </div>
  );
}
