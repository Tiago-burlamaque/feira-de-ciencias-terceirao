"use client";

import { useMemo, useState } from "react";

type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
};

const questions: QuizQuestion[] = [
  {
    question: "O que significa preservação ambiental?",
    options: [
      "Usar mais recursos naturais para crescer rápido",
      "Proteger a natureza para garantir o futuro",
      "Evitar qualquer atividade humana",
      "Reciclar apenas plástico",
    ],
    answer: 1,
  },
  {
    question: "Qual atitude ajuda no dia a dia?",
    options: [
      "Jogar lixo em qualquer lugar",
      "Tomar banhos mais longos",
      "Economizar água e energia",
      "Usar descartáveis sempre",
    ],
    answer: 2,
  },
  {
    question: "Sobre informações ambientais na internet:",
    options: [
      "Toda informação está correta",
      "É importante verificar fontes confiáveis",
      "Não faz diferença pesquisar",
      "Só vídeos curtos bastam",
    ],
    answer: 1,
  },
  {
    question: "Qual hábito é mais sustentável?",
    options: [
      "Reutilizar e reduzir consumo",
      "Trocar de celular todo ano",
      "Descartar óleo na pia",
      "Deixar luzes acesas sem necessidade",
    ],
    answer: 0,
  },
];

export default function Home() {
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null),
  );
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    return answers.reduce<number>((acc, value, index) => {
      if (value === questions[index].answer) return acc + 1;
      return acc;
    }, 0);
  }, [answers]);

  const resultMessage = useMemo(() => {
    if (score === questions.length) {
      return "Excelente! Você domina muito bem o tema.";
    }
    if (score >= questions.length / 2) {
      return "Muito bom! Você já tem uma boa consciência ambiental.";
    }
    return "Bom começo! Continue aprendendo e aplicando atitudes sustentáveis.";
  }, [score]);

  function setAnswer(questionIndex: number, optionIndex: number) {
    const next = [...answers];
    next[questionIndex] = optionIndex;
    setAnswers(next);
  }

  function resetQuiz() {
    setAnswers(Array(questions.length).fill(null));
    setSubmitted(false);
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-3 py-5 sm:gap-6 sm:px-4 sm:py-8 md:px-8">
      <section className="rounded-none border-4 border-black bg-[var(--nb-yellow)] p-4 shadow-[6px_6px_0_0_#000] sm:p-6 sm:shadow-[10px_10px_0_0_#000]">
        <p className="mb-2 inline-block border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase tracking-wide">
          Feira de Ciências
        </p>
        <h1 className="text-2xl font-black uppercase leading-tight sm:text-3xl md:text-5xl">
          Preservação Ambiental com Quiz
        </h1>
        <p className="mt-3 max-w-3xl text-sm font-semibold sm:text-base md:text-lg">
          Um site para aprender de forma simples, prática e divertida como
          cuidar do meio ambiente no dia a dia.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <article className="rounded-none border-4 border-black bg-[var(--nb-paper)] p-4 shadow-[6px_6px_0_0_#000] transition-none sm:p-5 sm:shadow-[8px_8px_0_0_#000] md:min-h-56 md:transition-transform md:duration-200 md:hover:-translate-x-1 md:hover:-translate-y-1">
          <h2 className="text-lg font-black uppercase sm:text-xl">Objetivo Geral</h2>
          <p className="mt-2 font-medium">
            Ajudar as pessoas a entenderem a importância da preservação
            ambiental usando um quiz para tornar o aprendizado mais
            interessante.
          </p>
        </article>

        <article className="rounded-none border-4 border-black bg-[var(--nb-blue)] p-4 shadow-[6px_6px_0_0_#000] transition-none sm:p-5 sm:shadow-[8px_8px_0_0_#000] md:min-h-56 md:transition-transform md:duration-200 md:hover:-translate-x-1 md:hover:-translate-y-1">
          <h2 className="text-lg font-black uppercase sm:text-xl">Justificativa</h2>
          <p className="mt-2 font-medium">
            Cuidar do meio ambiente é essencial para o nosso futuro. Um site
            com linguagem simples e quiz interativo facilita o aprendizado e
            motiva mudanças de hábito.
          </p>
        </article>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <article className="rounded-none border-4 border-black bg-[var(--nb-green)] p-4 shadow-[6px_6px_0_0_#000] transition-none sm:p-5 sm:shadow-[8px_8px_0_0_#000] md:min-h-72 md:transition-transform md:duration-200 md:hover:-translate-x-1 md:hover:-translate-y-1">
          <h2 className="text-lg font-black uppercase sm:text-xl">Objetivos Específicos</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 font-semibold">
            <li>Explicar de forma simples o que é preservação ambiental.</li>
            <li>Mostrar atitudes sustentáveis para o dia a dia.</li>
            <li>Criar um quiz para testar conhecimentos.</li>
            <li>Estimular reflexão sobre atitudes pessoais.</li>
            <li>Incentivar hábitos mais sustentáveis.</li>
          </ul>
        </article>

        <article className="rounded-none border-4 border-black bg-[var(--nb-pink)] p-4 shadow-[6px_6px_0_0_#000] transition-none sm:p-5 sm:shadow-[8px_8px_0_0_#000] md:min-h-72 md:transition-transform md:duration-200 md:hover:-translate-x-1 md:hover:-translate-y-1">
          <h2 className="text-lg font-black uppercase sm:text-xl">Problemas e Hipóteses</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 font-semibold">
            <li>Muitas pessoas ainda não conhecem bem o tema.</li>
            <li>Conteúdos educativos nem sempre são atrativos.</li>
            <li>Há muita informação errada ou confusa.</li>
            <li>Quiz pode tornar o aprendizado mais divertido.</li>
            <li>Explicações simples facilitam a compreensão.</li>
            <li>Um site pode alcançar mais pessoas.</li>
          </ul>
        </article>
      </section>

      <section className="rounded-none border-4 border-black bg-[var(--nb-paper)] p-4 shadow-[6px_6px_0_0_#000] sm:p-6 sm:shadow-[10px_10px_0_0_#000]">
        <h2 className="text-xl font-black uppercase sm:text-2xl">Quiz Ambiental</h2>
        <p className="mt-1 font-semibold">
          Marque as alternativas e teste seus conhecimentos.
        </p>

        <div className="mt-5 space-y-4">
          {questions.map((item, qIndex) => (
            <article
              key={item.question}
              className="rounded-none border-4 border-black bg-white p-4 md:transition-transform md:duration-200 md:hover:-translate-x-0.5 md:hover:-translate-y-0.5"
            >
              <h3 className="text-sm font-black sm:text-base">
                {qIndex + 1}. {item.question}
              </h3>
              <div className="mt-3 grid gap-2">
                {item.options.map((option, oIndex) => {
                  const selected = answers[qIndex] === oIndex;
                  const isCorrect = item.answer === oIndex;
                  const showResult = submitted && selected;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setAnswer(qIndex, oIndex)}
                      className={`w-full border-4 border-black px-3 py-2 text-left text-sm font-semibold transition-none sm:text-base md:transition-colors md:duration-150 ${
                        selected
                          ? "bg-[var(--nb-yellow)] shadow-[4px_4px_0_0_#000]"
                          : "bg-white hover:bg-[var(--nb-bg)]"
                      }`}
                    >
                      {option}
                      {showResult && (
                        <span className="ml-2 inline-block font-black">
                          {isCorrect ? "✓ Correta" : "✗ Incorreta"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="w-full border-4 border-black bg-[var(--nb-green)] px-4 py-2 text-sm font-black uppercase shadow-[4px_4px_0_0_#000] transition-none sm:w-auto sm:text-base md:transition-transform md:duration-150 md:hover:-translate-x-0.5 md:hover:-translate-y-0.5"
          >
            Ver Resultado
          </button>
          <button
            type="button"
            onClick={resetQuiz}
            className="w-full border-4 border-black bg-white px-4 py-2 text-sm font-black uppercase shadow-[4px_4px_0_0_#000] transition-none sm:w-auto sm:text-base md:transition-transform md:duration-150 md:hover:-translate-x-0.5 md:hover:-translate-y-0.5"
          >
            Reiniciar Quiz
          </button>
        </div>

        {submitted && (
          <div className="mt-5 border-4 border-black bg-[var(--nb-yellow)] p-4 shadow-[6px_6px_0_0_#000]">
            <p className="text-lg font-black uppercase sm:text-xl">
              Pontuação: {score}/{questions.length}
            </p>
            <p className="mt-1 font-semibold">{resultMessage}</p>
          </div>
        )}
      </section>
    </main>
  );
}
