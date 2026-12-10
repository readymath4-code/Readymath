import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lightbulb,
  Plus,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { ExerciseItem, ExerciseKind, MathTopic } from "../types/math";

interface ExerciseWorkspaceProps {
  topic: MathTopic;
  extraExercises: ExerciseItem[];
  correctIds: string[];
  onMarkResult: (exerciseId: string, isCorrect: boolean) => void;
  onAddGeneratedExercise: (topicId: string, exercise: ExerciseItem) => void;
  onBackToConcept: () => void;
  onAskAssistant: (problemQuestion: string, customPrompt?: string) => void;
}

function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/,/g, ".")
    .replace(/°/g, "");
}

export function ExerciseWorkspace({
  topic,
  extraExercises,
  correctIds,
  onMarkResult,
  onAddGeneratedExercise,
  onBackToConcept,
  onAskAssistant,
}: ExerciseWorkspaceProps) {
  const [filter, setFilter] = useState<"all" | ExerciseKind>("all");
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [textInputs, setTextInputs] = useState<Record<string, string>>({});
  const [checkedState, setCheckedState] = useState<Record<string, "correct" | "wrong">>({});
  const [hintLevels, setHintLevels] = useState<Record<string, number>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [generatingKind, setGeneratingKind] = useState<ExerciseKind | null>(null);
  const [generateError, setGenerateError] = useState<string | null>(null);

  const allExercises = [...topic.exercises, ...extraExercises];
  const filteredExercises =
    filter === "all" ? allExercises : allExercises.filter((ex) => ex.kind === filter);

  const solvedCount = allExercises.filter((ex) => correctIds.includes(ex.id)).length;

  function handleCheckTest(ex: ExerciseItem) {
    const selected = selectedOptions[ex.id];
    if (selected === undefined) return;
    const isCorrect = selected === ex.correctOptionIndex;
    setCheckedState((prev) => ({ ...prev, [ex.id]: isCorrect ? "correct" : "wrong" }));
    onMarkResult(ex.id, isCorrect);
  }

  function handleCheckMasala(ex: ExerciseItem) {
    const raw = textInputs[ex.id] ?? "";
    if (!raw.trim()) return;
    const normalizedInput = normalizeAnswer(raw);
    const accepted = (ex.acceptedAnswers ?? []).map(normalizeAnswer);
    const isCorrect = accepted.includes(normalizedInput);
    setCheckedState((prev) => ({ ...prev, [ex.id]: isCorrect ? "correct" : "wrong" }));
    onMarkResult(ex.id, isCorrect);
  }

  function handleResetExercise(exId: string) {
    setSelectedOptions((prev) => {
      const next = { ...prev };
      delete next[exId];
      return next;
    });
    setTextInputs((prev) => {
      const next = { ...prev };
      delete next[exId];
      return next;
    });
    setCheckedState((prev) => {
      const next = { ...prev };
      delete next[exId];
      return next;
    });
  }

  function handleRevealNextHint(ex: ExerciseItem) {
    setHintLevels((prev) => {
      const current = prev[ex.id] ?? 0;
      const nextLevel = Math.min(current + 1, ex.hints.length);
      return { ...prev, [ex.id]: nextLevel };
    });
  }

  async function handleGenerate(kind: ExerciseKind) {
    setGeneratingKind(kind);
    setGenerateError(null);
    try {
      const res = await fetch("/api/generate-exercise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          grade: topic.grade,
          topicTitle: topic.title,
          topicSummary: topic.summary,
          kind,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Mashq yaratishda xatolik yuz berdi.");
      }
      if (data.exercise) {
        onAddGeneratedExercise(topic.id, data.exercise as ExerciseItem);
        setFilter("all");
      }
    } catch (err) {
      setGenerateError(
        err instanceof Error ? err.message : "Yangi mashq yaratib bo'lmadi."
      );
    } finally {
      setGeneratingKind(null);
    }
  }

  return (
    <section id="test-va-masalalar" className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{topic.grade}-sinf</span>
              <span aria-hidden="true">·</span>
              <span>2-bosqich: Test va masalalar</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-700 font-medium">
                {solvedCount}/{allExercises.length} to'g'ri yechildi
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
              {topic.title} — Amaliy mashqlar
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToConcept}
              className="px-3.5 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Mavzu tushunchasiga qaytish
            </button>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { key: "all", label: "Barchasi" },
                  { key: "test", label: "Testlar" },
                  { key: "masala", label: "Masalalar" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.key
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Exercise Cards */}
      <div className="space-y-5">
        {filteredExercises.map((ex, index) => {
          const status = checkedState[ex.id];
          const alreadySolved = correctIds.includes(ex.id);
          const currentHintLevel = hintLevels[ex.id] ?? 0;
          const isSolutionShown = revealedSolutions[ex.id] ?? false;

          return (
            <article
              key={ex.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <span>{ex.kind === "test" ? "Test savoli" : "Yechiladigan masala"}</span>
                  {ex.isGenerated && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-blue-700 font-medium">Qo'shimcha mashq</span>
                    </>
                  )}
                  {(status === "correct" || alreadySolved) && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        To'g'ri yechilgan
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onAskAssistant(
                        ex.question,
                        `Ushbu ${
                          ex.kind === "test" ? "test" : "masala"
                        }ni yechishda menga yo'nalish bering: "${ex.question}"`
                      )
                    }
                    className="px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Yordamchidan so'rash
                  </button>
                </div>
              </div>

              <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
                {ex.question}
              </p>

              {/* Multiple choice Test UI */}
              {ex.kind === "test" && ex.options && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ex.options.map((opt, optIdx) => {
                      const isSelected = selectedOptions[ex.id] === optIdx;
                      const isCorrectOpt = ex.correctOptionIndex === optIdx;
                      let optionStyle =
                        "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800";

                      if (status && isSelected && status === "correct") {
                        optionStyle =
                          "border-emerald-600 bg-emerald-50 text-emerald-900 font-medium";
                      } else if (status && isSelected && status === "wrong") {
                        optionStyle =
                          "border-red-600 bg-red-50 text-red-900 font-medium";
                      } else if (status === "wrong" && isCorrectOpt) {
                        optionStyle =
                          "border-emerald-300 bg-emerald-50/50 text-emerald-900";
                      } else if (isSelected) {
                        optionStyle =
                          "border-blue-700 bg-blue-50 text-blue-900 font-medium";
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            setSelectedOptions((prev) => ({ ...prev, [ex.id]: optIdx }));
                            if (checkedState[ex.id]) {
                              setCheckedState((prev) => {
                                const next = { ...prev };
                                delete next[ex.id];
                                return next;
                              });
                            }
                          }}
                          className={`text-left px-4 py-3 rounded-lg border transition-colors flex items-center gap-3 cursor-pointer min-h-[44px] ${optionStyle}`}
                        >
                          <span className="font-mono text-xs font-semibold w-6 h-6 rounded border border-current/25 flex items-center justify-center shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="text-sm">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={selectedOptions[ex.id] === undefined}
                      onClick={() => handleCheckTest(ex)}
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Javobni tekshirish
                    </button>
                    {status && (
                      <button
                        type="button"
                        onClick={() => handleResetExercise(ex.id)}
                        className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Qayta yechish
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Open-ended Masala UI */}
              {ex.kind === "masala" && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="relative flex-1 max-w-sm">
                      <input
                        type="text"
                        value={textInputs[ex.id] ?? ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTextInputs((prev) => ({ ...prev, [ex.id]: val }));
                          if (checkedState[ex.id]) {
                            setCheckedState((prev) => {
                              const next = { ...prev };
                              delete next[ex.id];
                              return next;
                            });
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleCheckMasala(ex);
                        }}
                        placeholder="Javobni kiriting..."
                        aria-label="Masala javobi"
                        className="w-full px-4 py-2.5 text-sm font-mono bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
                      />
                      {ex.answerUnit && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 pointer-events-none">
                          {ex.answerUnit}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={!(textInputs[ex.id] ?? "").trim()}
                      onClick={() => handleCheckMasala(ex)}
                      className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Tekshirish
                    </button>
                    {status && (
                      <button
                        type="button"
                        onClick={() => handleResetExercise(ex.id)}
                        className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Tozalash
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Verification Feedback */}
              {status === "correct" && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Barakalla! Javobingiz to'g'ri.</span>
                  </div>
                  <p className="text-sm text-emerald-900 font-mono">{ex.solution}</p>
                </div>
              )}

              {status === "wrong" && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-2.5 text-sm text-red-900">
                  <XCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Javob mos kelmadi. </span>
                    <span>
                      Ishoradan foydalanib qayta hisoblab ko'ring yoki yordamchidan so'rang.
                    </span>
                  </div>
                </div>
              )}

              {/* Built-in Progressive Hints & Full Solution */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  {currentHintLevel < ex.hints.length && (
                    <button
                      type="button"
                      onClick={() => handleRevealNextHint(ex)}
                      className="px-3 py-1.5 text-xs font-medium text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      {currentHintLevel === 0
                        ? "Yordamchi ishora (1-qadam)"
                        : `Keyingi ishora (${currentHintLevel + 1}/${ex.hints.length})`}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setRevealedSolutions((prev) => ({
                        ...prev,
                        [ex.id]: !prev[ex.id],
                      }))
                    }
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {isSolutionShown ? "Yechimni yashirish" : "To'liq yechimni ko'rish"}
                  </button>
                </div>

                {currentHintLevel > 0 && (
                  <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3.5 space-y-1.5">
                    <div className="text-xs font-semibold text-amber-900">
                      Bosqichma-bosqich yordamchi
                    </div>
                    <ul className="space-y-1 text-sm text-amber-950">
                      {ex.hints.slice(0, currentHintLevel).map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-xs text-amber-700 mt-0.5 tabular-nums">
                            {i + 1}.
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {isSolutionShown && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                    <div className="text-xs font-semibold text-slate-700">To'liq yechim</div>
                    <p className="text-sm font-mono text-slate-900">{ex.solution}</p>
                    {ex.kind === "masala" && ex.acceptedAnswers?.[0] && (
                      <p className="text-xs text-slate-600">
                        To'g'ri javob:{" "}
                        <strong className="font-mono text-slate-900">
                          {ex.acceptedAnswers[0]}
                          {ex.answerUnit ? ` ${ex.answerUnit}` : ""}
                        </strong>
                      </p>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Extra Practice Generator */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-slate-900">
            Qo'shimcha mashq kerakmi?
          </h3>
          <p className="text-sm text-slate-600">
            Yordamchi ushbu mavzu bo'yicha darajangizga mos yangi test yoki masala tuzib beradi.
          </p>
          {generateError && (
            <p className="text-xs text-red-700 font-medium pt-1">{generateError}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={generatingKind !== null}
            onClick={() => handleGenerate("test")}
            className="px-4 py-2 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {generatingKind === "test" ? "Tuzilmoqda..." : "Yangi test tuzish"}
          </button>
          <button
            type="button"
            disabled={generatingKind !== null}
            onClick={() => handleGenerate("masala")}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {generatingKind === "masala" ? "Tuzilmoqda..." : "Yangi masala tuzish"}
          </button>
        </div>
      </div>
    </section>
  );
}
