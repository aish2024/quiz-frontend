"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type Option = { id: string; label: string };
type Question = { id: string; text: string; options: Option[]; correctId: string };

const QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "What sound does a cat make?",
    options: [
      { id: "a", label: "Bhau-Bhau" },
      { id: "b", label: "Meow-Meow" },
      { id: "c", label: "Oink-Oink" },
    ],
    correctId: "b",
  },
  {
    id: "q2",
    text: "What would you probably find in your fridge?",
    options: [
      { id: "a", label: "Shoes" },
      { id: "b", label: "Ice Cream" },
      { id: "c", label: "Books" },
    ],
    correctId: "b",
  },
  {
    id: "q3",
    text: "What color are bananas?",
    options: [
      { id: "a", label: "Blue" },
      { id: "b", label: "Yellow" },
      { id: "c", label: "Red" },
    ],
    correctId: "b",
  },
  {
    id: "q4",
    text: "How many stars are in the sky?",
    options: [
      { id: "a", label: "Two" },
      { id: "b", label: "Infinite" },
      { id: "c", label: "One Hundred" },
    ],
    correctId: "b",
  },
];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function QuizApp() {
  const total = QUESTIONS.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const current = QUESTIONS[index];
  const allAnswered = useMemo(
    () => QUESTIONS.every((q) => Boolean(answers[q.id])),
    [answers]
  );

  const scorePercent = useMemo(() => {
    const correct = QUESTIONS.reduce((acc, q) => acc + (answers[q.id] === q.correctId ? 1 : 0), 0);
    // Using Math.floor keeps the UI stable and matches the “62%”-style look from the reference screenshots.
    return Math.floor((correct / total) * 100);
  }, [answers, total]);

  const selectedId = answers[current.id];

  // Keyboard navigation inside the option list (WCAG-friendly).
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => {
    optionRefs.current = optionRefs.current.slice(0, current.options.length);
  }, [current.options.length]);

  function choose(optionId: string) {
    setAnswers((prev) => ({ ...prev, [current.id]: optionId }));
  }

  function next() {
    setIndex((i) => clamp(i + 1, 0, total - 1));
  }

  function prev() {
    setIndex((i) => clamp(i - 1, 0, total - 1));
  }

  function submit() {
    if (!allAnswered) return;
    setSubmitted(true);
  }

  function restart() {
    setIndex(0);
    setAnswers({});
    setSubmitted(false);
  }

  const containerVariants = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
  };

  return (
    <div className="relative mx-auto flex min-h-screen w-full items-center justify-center px-10 py-12">
      {/* Decorative left sticker (speech bubble + paw) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-10 hidden select-none md:block"
      >
        <div className="relative">
          <div className="rounded-2xl border border-sky-200 bg-white/85 px-5 py-3 text-slate-700 shadow-soft">
            <span className="font-semibold">Best of luck !</span>
          </div>
          <div className="absolute -bottom-3 left-8 h-6 w-6 rotate-45 border-b border-r border-sky-200 bg-white/85" />
        </div>
        <div className="mt-6 inline-flex h-20 w-20 items-center justify-center rounded-3xl border border-sky-200 bg-white/75 shadow-soft">
          <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
            <path d="M32 44c-10 0-18 7-18 13 0 4 6 6 18 6s18-2 18-6c0-6-8-13-18-13Z" fill="#FBCFE8"/>
            <circle cx="18" cy="28" r="6" fill="#FBCFE8"/>
            <circle cx="30" cy="22" r="6" fill="#FBCFE8"/>
            <circle cx="46" cy="28" r="6" fill="#FBCFE8"/>
            <circle cx="38" cy="18" r="6" fill="#FBCFE8"/>
            <path d="M32 44c-10 0-18 7-18 13 0 4 6 6 18 6s18-2 18-6c0-6-8-13-18-13Z" stroke="#F472B6" strokeWidth="2"/>
            <circle cx="18" cy="28" r="6" stroke="#F472B6" strokeWidth="2"/>
            <circle cx="30" cy="22" r="6" stroke="#F472B6" strokeWidth="2"/>
            <circle cx="46" cy="28" r="6" stroke="#F472B6" strokeWidth="2"/>
            <circle cx="38" cy="18" r="6" stroke="#F472B6" strokeWidth="2"/>
          </svg>
        </div>
      </div>

      {/* Main Card */}
      <div className="relative w-[1100px] max-w-[1100px]">
        <div className="rounded-[44px] border border-white/40 bg-white/30 p-8 shadow-soft backdrop-blur-xl">
          <div className="rounded-[36px] border border-white/60 bg-white/60 px-10 py-12 shadow-soft backdrop-blur">
            {/* Header */}
            <header className="text-center">
              <h1 className="font-display text-6xl font-semibold tracking-tight text-slate-800">
                <span className="italic">Test</span>{" "}
                <span className="bg-gradient-to-r from-slate-800 to-sky-500 bg-clip-text text-transparent">
                  Your Knowledge
                </span>
              </h1>
              <p className="mx-auto mt-6 inline-flex items-center justify-center rounded-xl bg-white/80 px-5 py-2 text-sm text-slate-600 shadow">
                Answer all questions to see your results
              </p>
            </header>

            {/* Progress */}
            <div className="mt-10 flex items-center justify-center">
              <div className="flex w-[620px] items-center gap-4">
                {Array.from({ length: total }).map((_, i) => {
                  const state = i < index ? "done" : i === index ? "active" : "todo";
                  return (
                    <div
                      key={i}
                      className={[
                        "h-1 flex-1 rounded-full",
                        state === "todo" ? "bg-slate-200" : "bg-slate-700",
                      ].join(" ")}
                      aria-hidden="true"
                    />
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div className="mt-10">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.section
                    key={current.id}
                    variants={containerVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="mx-auto w-[720px] max-w-[720px]"
                  >
                    <div className="rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50 to-white px-6 py-4 text-center shadow-sm">
                      <h2 className="text-lg font-semibold text-slate-700">
                        {index + 1}. {current.text}
                      </h2>
                    </div>

                    <div
                      className="mt-6 space-y-4"
                      role="radiogroup"
                      aria-label={`Question ${index + 1}`}
                      onKeyDown={(e) => {
                        const opts = current.options;
                        const currentPos = Math.max(
                          0,
                          opts.findIndex((o) => o.id === selectedId)
                        );

                        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                          e.preventDefault();
                          const nextPos = clamp(currentPos + 1, 0, opts.length - 1);
                          const nextId = opts[nextPos]?.id;
                          if (nextId) choose(nextId);
                          optionRefs.current[nextPos]?.focus();
                        }
                        if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                          e.preventDefault();
                          const prevPos = clamp(currentPos - 1, 0, opts.length - 1);
                          const prevId = opts[prevPos]?.id;
                          if (prevId) choose(prevId);
                          optionRefs.current[prevPos]?.focus();
                        }
                        if (e.key === "Enter" && selectedId) {
                          e.preventDefault();
                        }
                      }}
                    >
                      {current.options.map((opt, i) => {
                        const isSelected = selectedId === opt.id;
                        return (
                          <motion.button
                            key={opt.id}
                            ref={(el) => {
                              optionRefs.current[i] = el;
                            }}
                            type="button"
                            onClick={() => choose(opt.id)}
                            role="radio"
                            aria-checked={isSelected}
                            className={[
                              "w-full rounded-2xl border px-6 py-5 text-center text-lg font-semibold shadow-sm transition",
                              "bg-gradient-to-b from-white to-sky-50",
                              "hover:-translate-y-0.5 hover:shadow-soft",
                              isSelected
                                ? "border-sky-400 bg-gradient-to-b from-sky-100 to-white text-slate-800"
                                : "border-sky-200 text-slate-700",
                            ].join(" ")}
                            whileTap={{ scale: 0.99 }}
                          >
                            {opt.label}
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Footer nav */}
                    <div className="mt-8 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={prev}
                        disabled={index === 0}
                        className={[
                          "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-50/60",
                          "text-slate-700 shadow-sm transition hover:bg-sky-50 hover:shadow",
                          "disabled:opacity-45 disabled:hover:shadow-sm",
                        ].join(" ")}
                        aria-label="Previous question"
                      >
                        <ArrowLeft size={18} />
                      </button>

                      {index < total - 1 ? (
                        <button
                          type="button"
                          onClick={next}
                          disabled={!selectedId}
                          className={[
                            "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-50/60",
                            "text-slate-700 shadow-sm transition hover:bg-sky-50 hover:shadow",
                            "disabled:opacity-45 disabled:hover:shadow-sm",
                          ].join(" ")}
                          aria-label="Next question"
                        >
                          <ArrowRight size={18} />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={submit}
                          disabled={!allAnswered}
                          className={[
                            "ml-2 inline-flex items-center justify-center rounded-xl bg-sky-200/70 px-7 py-3 font-semibold text-slate-800",
                            "shadow-sm transition hover:bg-sky-200 hover:shadow",
                            "disabled:opacity-45 disabled:hover:shadow-sm",
                          ].join(" ")}
                        >
                          Submit
                        </button>
                      )}
                    </div>
                  </motion.section>
                ) : (
                  <motion.section
                    key="result"
                    variants={containerVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="mx-auto flex w-[720px] max-w-[720px] flex-col items-center justify-center py-10 text-center"
                    aria-live="polite"
                  >
                    <button
                      type="button"
                      onClick={restart}
                      className="mb-10 rounded-xl bg-white/70 px-7 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:shadow"
                    >
                      Keep Learning!
                    </button>

                    <div className="font-display text-5xl font-semibold text-slate-800">
                      Your Final score is
                    </div>

                    <div className="mt-4 font-display text-[140px] font-semibold leading-none text-slate-800">
                      {scorePercent}
                      <span className="ml-2 align-super text-4xl font-semibold text-slate-700">%</span>
                    </div>

                    <button
                      type="button"
                      onClick={restart}
                      className="mt-14 rounded-xl bg-sky-200/70 px-10 py-4 font-semibold text-slate-800 shadow-sm transition hover:bg-sky-200 hover:shadow"
                    >
                      Start Again
                    </button>
                  </motion.section>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle outer glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-10 h-[540px] w-[980px] -translate-x-1/2 rounded-[60px] bg-white/25 blur-3xl" />
      </div>
    </div>
  );
}
