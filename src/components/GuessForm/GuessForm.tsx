// src/components/GuessForm/GuessForm.tsx

import type { FormEvent } from "react";

import "./GuessForm.css";

type GuessFormProps = {
  guess: string;
  disabled?: boolean;
  onGuessChange: (value: string) => void;
  onGuessSubmit: () => void;
};

export function GuessForm({
  guess,
  disabled = false,
  onGuessChange,
  onGuessSubmit,
}: GuessFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onGuessSubmit();
  }

  return (
    <form className="guess-form" onSubmit={handleSubmit}>
      <label htmlFor="guess">
        Digite o seu palpite
      </label>

      <input
        id="guess"
        name="guess"
        type="number"
        min="1"
        max="100"
        step="1"
        value={guess}
        onChange={(event) => onGuessChange(event.target.value)}
        placeholder="Ex.: 50"
        autoComplete="off"
        disabled={disabled}
      />

      <button
        type="submit"
        disabled={disabled || guess.trim() === ""}
      >
        Adivinhar
      </button>
    </form>
  );
}