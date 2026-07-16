// src/components/Game/Game.tsx

import { useEffect, useState } from "react";

import { GuessForm } from "../GuessForm/GuessForm";

import "./Game.css";

const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

function generateSecretNumber() {
  return Math.floor(
    Math.random() * (MAX_NUMBER - MIN_NUMBER + 1),
  ) + MIN_NUMBER;
}

export function Game() {
  const [secretNumber, setSecretNumber] = useState(
    generateSecretNumber,
  );

  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [hasWon, setHasWon] = useState(false);

  const [message, setMessage] = useState(
    `Digite um número entre ${MIN_NUMBER} e ${MAX_NUMBER}.`,
  );

  useEffect(() => {
    console.log("Número secreto exibido propositalmente:", secretNumber);
  }, [secretNumber]);

  function handleGuessSubmit() {
    const numericGuess = Number(guess);

    if (
      !Number.isInteger(numericGuess) ||
      numericGuess < MIN_NUMBER ||
      numericGuess > MAX_NUMBER
    ) {
      setMessage(
        `Informe um número inteiro entre ${MIN_NUMBER} e ${MAX_NUMBER}.`,
      );

      return;
    }

    const nextAttempts = attempts + 1;

    setAttempts(nextAttempts);

    if (numericGuess < secretNumber) {
      setMessage("O número secreto é maior.");
      setGuess("");
      return;
    }

    if (numericGuess > secretNumber) {
      setMessage("O número secreto é menor.");
      setGuess("");
      return;
    }

    setHasWon(true);

    setMessage(
      `Parabéns! Você acertou em ${nextAttempts} ${
        nextAttempts === 1 ? "tentativa" : "tentativas"
      }.`,
    );
  }

  function handleRestart() {
    setSecretNumber(generateSecretNumber());
    setGuess("");
    setAttempts(0);
    setHasWon(false);

    setMessage(
      `Digite um número entre ${MIN_NUMBER} e ${MAX_NUMBER}.`,
    );
  }

  return (
    <section className="game">
      <header className="game__header">
        <span className="game__subtitle">
          Jogo da Adivinhação
        </span>

        <h1>Descubra o número secreto</h1>

        <p>
          Escolhi um número entre {MIN_NUMBER} e {MAX_NUMBER}.
          Tente adivinhá-lo!
        </p>
      </header>

      <div className="game__content">
        <p className="game__message" aria-live="polite">
          {message}
        </p>

        <GuessForm
          guess={guess}
          disabled={hasWon}
          onGuessChange={setGuess}
          onGuessSubmit={handleGuessSubmit}
        />

        <p className="game__attempts">
          Tentativas: <strong>{attempts}</strong>
        </p>

        {hasWon && (
          <button
            className="game__restart"
            type="button"
            onClick={handleRestart}
          >
            Jogar novamente
          </button>
        )}
      </div>
    </section>
  );
}