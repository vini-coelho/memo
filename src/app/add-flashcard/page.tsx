"use client";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, useFieldArray } from "react-hook-form";
import { useGlobal } from "@/hooks/useGlobal";
import { createFlashCard } from "@/services/decks";
import { useEffect } from "react";
import Input from "@/components/form/Input";
import Loader from "@/components/Loader";
import Button from "@/components/Button";

interface Fields {
  deckId: string;
  flashCards: {
    id?: string;
    question: string;
    answer: string;
  }[];
}

const schema = yup.object().shape({
  deckId: yup.string().required("O deck é obrigatório"),
  flashCards: yup
    .array()
    .of(
      yup.object().shape({
        question: yup.string().required("A pergunta é obrigatória"),
        answer: yup.string().required("A resposta é obrigatória"),
      })
    )
    .required("Pelo menos um flashcard é necessário"),
});

export default function AddFlashCard() {
  const { decks, isLoading } = useGlobal();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting, dirtyFields },
    reset,
  } = useForm<Fields>({
    resolver: yupResolver(schema),
  });
  const { fields, append } = useFieldArray({
    name: "flashCards",
    control,
  });

  useEffect(() => {
    if (!isLoading && decks.length > 0 && fields.length === 0) {
      reset({
        flashCards: Object.values(decks[0].cards),
      });
    }
  }, [decks, fields.length, isLoading, reset]);

  async function onSubmit(data: Fields) {
    const promises = data.flashCards.reduce((acc, flashCard, index) => {
      if (
        !dirtyFields.flashCards?.[index]?.question &&
        !dirtyFields.flashCards?.[index]?.answer
      )
        return acc;
      return [
        ...acc,
        createFlashCard({
          ...flashCard,
          deckId: data.deckId,
          id: flashCard.id || undefined,
        }),
      ];
    }, [] as Promise<string>[]);

    await Promise.all(promises);
  }

  if (isLoading)
    return (
      <div className="font-sans bg-main flex flex-col items-center justify-center min-h-screen p-8 sm:p-20">
        <Loader />
      </div>
    );

  return (
    <div className="font-sans bg-main flex flex-col items-center min-h-screen p-8 sm:p-20">
      <h1 className="text-4xl font-bold tracking-tight text-light">
        Welcome to <span className="text-accent">Memo</span>.
      </h1>
      <form
        className="flex flex-col gap-4 w-full max-w-md mt-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        <select
          {...register(`deckId`)}
          className="p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-main"
        >
          <option value="" disabled>
            Selecione um Deck
          </option>
          {decks.map((deck) => (
            <option key={deck.id} value={deck.id}>
              {deck.name}
            </option>
          ))}
        </select>
        {fields.map((field, index) => (
          <div key={field.id} className="flex flex-row gap-2">
            <Input
              {...register(`flashCards.${index}.question`)}
              isDirty={dirtyFields.flashCards?.[index]?.question}
              type="text"
              placeholder="Pergunta"
              error={errors.flashCards?.[index]?.question?.message}
            />
            <Input
              {...register(`flashCards.${index}.answer`)}
              isDirty={dirtyFields.flashCards?.[index]?.answer}
              type="text"
              placeholder="Resposta"
              error={errors.flashCards?.[index]?.answer?.message}
            />
          </div>
        ))}

        <Button
          disabled={isSubmitting}
          onClick={() => append({ question: "", answer: "" })}
        >
          Adicionar
        </Button>
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Salvando..." : "Salvar"}
        </Button>
      </form>
    </div>
  );
}
