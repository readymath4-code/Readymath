import { useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, ChevronRight, MessageSquare } from "lucide-react";
import { AssistantDrawer } from "./components/AssistantDrawer";
import { ConceptView } from "./components/ConceptView";
import { ExerciseWorkspace } from "./components/ExerciseWorkspace";
import { GRADES, getGradeMeta, getTopicsByGrade } from "./data/curriculum";
import type {
  AssistantMessage,
  ExerciseItem,
  GradeBand,
  StudentProgress,
} from "./types/math";

const PROGRESS_STORAGE_KEY = "matematika-maktabi-progress-v1";
const HERO_IMAGE_PATH = "/src/assets/images/hero_math_academy_1796930844998.jpg";

function loadInitialProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudentProgress>;
      return {
        completedExerciseIds: Array.isArray(parsed.completedExerciseIds)
          ? parsed.completedExerciseIds
          : [],
        correctExerciseIds: Array.isArray(parsed.correctExerciseIds)
          ? parsed.correctExerciseIds
          : [],
        studiedTopicIds: Array.isArray(parsed.studiedTopicIds)
          ? parsed.studiedTopicIds
          : [],
      };
    }
  } catch {
    // Ignore malformed storage
  }
  return {
    completedExerciseIds: [],
    correctExerciseIds: [],
    studiedTopicIds: [],
  };
}

export default function App() {
  const [selectedBand, setSelectedBand] = useState<"all" | GradeBand>("all");
  const [selectedGrade, setSelectedGrade] = useState<number>(5);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(() => {
    const initialTopics = getTopicsByGrade(5);
    return initialTopics[0]?.id ?? "";
  });
  const [learningStage, setLearningStage] = useState<"concept" | "exercises">("concept");
  const [progress, setProgress] = useState<StudentProgress>(loadInitialProgress);
  const [generatedByTopic, setGeneratedByTopic] = useState<Record<string, ExerciseItem[]>>({});
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  // Assistant Drawer state
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantTab, setAssistantTab] = useState<"chat" | "formulas" | "calculator">("chat");
  const [activeProblemQuestion, setActiveProblemQuestion] = useState<string | null>(null);
  const [assistantMessages, setAssistantMessages] = useState<AssistantMessage[]>([]);
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantError, setAssistantError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const gradeMeta = useMemo(() => getGradeMeta(selectedGrade), [selectedGrade]);
  const gradeTopics = useMemo(() => getTopicsByGrade(selectedGrade), [selectedGrade]);

  const activeTopic = useMemo(() => {
    return gradeTopics.find((t) => t.id === selectedTopicId) ?? gradeTopics[0];
  }, [gradeTopics, selectedTopicId]);

  const visibleGrades = useMemo(() => {
    if (selectedBand === "all") return GRADES;
    return GRADES.filter((g) => g.band === selectedBand);
  }, [selectedBand]);

  function handleSelectBand(band: "all" | GradeBand) {
    setSelectedBand(band);
    if (band !== "all") {
      const firstInBand = GRADES.find((g) => g.band === band);
      if (firstInBand && gradeMeta.band !== band) {
        handleSelectGrade(firstInBand.grade);
      }
    }
  }

  function handleSelectGrade(grade: number) {
    setSelectedGrade(grade);
    const nextTopics = getTopicsByGrade(grade);
    if (nextTopics[0]) {
      setSelectedTopicId(nextTopics[0].id);
    }
    setLearningStage("concept");
    setActiveProblemQuestion(null);
  }

  function handleSelectTopic(topicId: string) {
    setSelectedTopicId(topicId);
    setLearningStage("concept");
    setActiveProblemQuestion(null);
    const target = document.getElementById("oquv-maydoni");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleProceedToExercises() {
    if (activeTopic && !progress.studiedTopicIds.includes(activeTopic.id)) {
      setProgress((prev) => ({
        ...prev,
        studiedTopicIds: [...prev.studiedTopicIds, activeTopic.id],
      }));
    }
    setLearningStage("exercises");
    const target = document.getElementById("oquv-maydoni");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleMarkExerciseResult(exerciseId: string, isCorrect: boolean) {
    setProgress((prev) => {
      const completed = prev.completedExerciseIds.includes(exerciseId)
        ? prev.completedExerciseIds
        : [...prev.completedExerciseIds, exerciseId];
      const correct = isCorrect
        ? prev.correctExerciseIds.includes(exerciseId)
          ? prev.correctExerciseIds
          : [...prev.correctExerciseIds, exerciseId]
        : prev.correctExerciseIds;
      return {
        ...prev,
        completedExerciseIds: completed,
        correctExerciseIds: correct,
      };
    });
  }

  function handleAddGeneratedExercise(topicId: string, exercise: ExerciseItem) {
    setGeneratedByTopic((prev) => ({
      ...prev,
      [topicId]: [...(prev[topicId] ?? []), exercise],
    }));
  }

  async function sendAssistantMessage(
    text: string,
    mode: "hint" | "explain" | "check" | "chat" = "chat",
    problemOverride?: string | null
  ) {
    const userMsg: AssistantMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
      timestamp: Date.now(),
    };

    const nextHistory = [...assistantMessages, userMsg];
    setAssistantMessages(nextHistory);
    setAssistantLoading(true);
    setAssistantError(null);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          grade: selectedGrade,
          topicTitle: activeTopic?.title,
          problemQuestion: problemOverride ?? activeProblemQuestion ?? undefined,
          userMessage: text,
          mode,
          history: assistantMessages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Yordamchi javob bera olmadi.");
      }
      const replyMsg: AssistantMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: data.reply,
        timestamp: Date.now(),
      };
      setAssistantMessages((prev) => [...prev, replyMsg]);
    } catch (err) {
      setAssistantError(
        err instanceof Error ? err.message : "Server bilan bog'lanishda xatolik."
      );
    } finally {
      setAssistantLoading(false);
    }
  }

  function openAssistantWithPrompt(
    prompt?: string,
    tab: "chat" | "formulas" | "calculator" = "chat",
    problemQuestion?: string
  ) {
    setAssistantTab(tab);
    setActiveProblemQuestion(problemQuestion ?? null);
    setIsAssistantOpen(true);
    if (prompt) {
      void sendAssistantMessage(prompt, problemQuestion ? "hint" : "explain", problemQuestion ?? null);
    }
  }

  if (!activeTopic) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#bosh-sahifa"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Matematika Maktabi
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#sinflar"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Sinflar
            </a>
            <a
              href="#oquv-maydoni"
              onClick={() => setLearningStage("concept")}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Mavzu tushunchasi
            </a>
            <a
              href="#oquv-maydoni"
              onClick={() => setLearningStage("exercises")}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Test va masalalar
            </a>
            <button
              type="button"
              onClick={() => openAssistantWithPrompt(undefined, "formulas")}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Formulalar
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openAssistantWithPrompt(undefined, "chat")}
              className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Yordamchi
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Hero Split */}
        <section id="bosh-sahifa" className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
                  <span>1–11-sinflar dasturi</span>
                  <span aria-hidden="true">·</span>
                  <span>Tushuncha, test va masalalar</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight text-balance">
                  Har bir sinf uchun matematika tushunchalari, testlar va masalalar
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  Mashqlarni yechishdan oldin mavzuning asosiy qoidasini interaktiv model orqali
                  tushunib oling. Qiyin masalada qolib ketsangiz, sinf yordamchisi qadam-baqadam
                  yo'nalish beradi.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#oquv-maydoni"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  {gradeMeta.label}ni boshlash
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a
                  href="#sinflar"
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Sinfni almashtirish
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 min-h-[240px]">
              {!heroImageFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Geometrik jismlar, sirkul va parabola grafigi tasvirlangan matematika illyustratsiyasi"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageFailed(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[240px] bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col items-center justify-center p-6 text-center gap-2">
                  <BookOpen className="w-8 h-8 text-blue-700" />
                  <span className="text-sm font-medium text-slate-700">
                    Matematika Maktabi
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* 4-column summary strip below hero split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
              <div className="text-xs text-slate-500">Sinf qamrovi</div>
              <div className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                1–11-sinflar
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
              <div className="text-xs text-slate-500">O'rganilgan mavzular</div>
              <div className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                {progress.studiedTopicIds.length} / 22
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
              <div className="text-xs text-slate-500">To'g'ri yechilgan mashqlar</div>
              <div className="font-mono text-xl font-semibold text-emerald-700 tabular-nums">
                {progress.correctExerciseIds.length} ta
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
              <div className="text-xs text-slate-500">Tanlangan sinf</div>
              <div className="font-mono text-xl font-semibold text-blue-700 tabular-nums">
                {gradeMeta.label}
              </div>
            </div>
          </div>
        </section>

        {/* Grade & Topic Category Selector */}
        <section id="sinflar" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Sinflar va mavzular kategoriyasi
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                O'zingizga kerakli sinfni tanlang — har bir sinf uchun alohida mavzular va yordamchi
                mavjud.
              </p>
            </div>

            {/* Band filter tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto overflow-x-auto max-w-full">
              {(
                [
                  { key: "all", label: "Barcha sinflar" },
                  { key: "boshlangich", label: "1–4-sinf" },
                  { key: "orta", label: "5–9-sinf" },
                  { key: "yuqori", label: "10–11-sinf" },
                ] as const
              ).map((band) => (
                <button
                  key={band.key}
                  type="button"
                  onClick={() => handleSelectBand(band.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedBand === band.key
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {band.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grade selector strip */}
          <div className="flex flex-wrap gap-2">
            {visibleGrades.map((g) => {
              const isActive = g.grade === selectedGrade;
              return (
                <button
                  key={g.grade}
                  type="button"
                  onClick={() => handleSelectGrade(g.grade)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    isActive
                      ? "bg-blue-700 text-white border-blue-700"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          {/* Selected Grade Overview & Topics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Grade Helper Summary Card */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <div className="text-xs text-slate-500">
                  {gradeMeta.bandLabel} · Sinf yordamchisi
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {gradeMeta.label} yo'nalishi
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{gradeMeta.focus}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="text-xs font-semibold text-slate-900">Asosiy eslatmalar</div>
                <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                  {gradeMeta.helperTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-blue-700 tabular-nums">{i + 1}.</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openAssistantWithPrompt(undefined, "formulas")}
                  className="px-3.5 py-2 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sinf formulalari
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openAssistantWithPrompt(
                      `${gradeMeta.label} matematikasini o'zlashtirish uchun eng muhim maslahatlarni bering.`,
                      "chat"
                    )
                  }
                  className="px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Yordamchidan so'rash
                </button>
              </div>
            </div>

            {/* Topics List for Selected Grade */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {gradeTopics.map((topic) => {
                const isSelected = topic.id === activeTopic.id;
                const isStudied = progress.studiedTopicIds.includes(topic.id);
                const topicExercises = [
                  ...topic.exercises,
                  ...(generatedByTopic[topic.id] ?? []),
                ];
                const solvedInTopic = topicExercises.filter((ex) =>
                  progress.correctExerciseIds.includes(ex.id)
                ).length;

                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic.id)}
                    className={`text-left bg-white rounded-xl p-6 border transition-colors flex flex-col justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? "border-blue-700 ring-1 ring-blue-700"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span>
                          {topic.category} · {topic.estimatedMinutes} daqiqa
                        </span>
                        {isStudied && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            O'rganildi
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                        {topic.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{topic.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono tabular-nums text-slate-600">
                        {solvedInTopic}/{topicExercises.length} mashq yechildi
                      </span>
                      <span className="font-medium text-blue-700 inline-flex items-center gap-1">
                        {isSelected ? "Tanlangan mavzu" : "Mavzuni ochish"}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Active Learning Workspace: Stage 1 (Concept) -> Stage 2 (Tests & Problems) */}
        <section id="oquv-maydoni" className="space-y-5 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-5 py-3.5">
            <div className="text-sm text-slate-700">
              <span className="font-medium text-slate-900">{gradeMeta.label}</span>
              <span className="mx-2 text-slate-300">/</span>
              <span>{activeTopic.title}</span>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setLearningStage("concept")}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  learningStage === "concept"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                1. Mavzu tushunchasi
              </button>
              <button
                type="button"
                onClick={() => setLearningStage("exercises")}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  learningStage === "exercises"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                2. Test va masalalar
              </button>
            </div>
          </div>

          {learningStage === "concept" ? (
            <ConceptView
              topic={activeTopic}
              gradeMeta={gradeMeta}
              isStudied={progress.studiedTopicIds.includes(activeTopic.id)}
              onProceedToExercises={handleProceedToExercises}
              onOpenAssistant={(prompt) => openAssistantWithPrompt(prompt, "chat")}
            />
          ) : (
            <ExerciseWorkspace
              topic={activeTopic}
              extraExercises={generatedByTopic[activeTopic.id] ?? []}
              correctIds={progress.correctExerciseIds}
              onMarkResult={handleMarkExerciseResult}
              onAddGeneratedExercise={handleAddGeneratedExercise}
              onBackToConcept={() => setLearningStage("concept")}
              onAskAssistant={(question, prompt) =>
                openAssistantWithPrompt(prompt, "chat", question)
              }
            />
          )}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>Matematika Maktabi · 1–11-sinflar uchun o'quv platformasi</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => openAssistantWithPrompt(undefined, "calculator")}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Kalkulyator
            </button>
            <button
              type="button"
              onClick={() =>
                setProgress({
                  completedExerciseIds: [],
                  correctExerciseIds: [],
                  studiedTopicIds: [],
                })
              }
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Natijalarni tozalash
            </button>
          </div>
        </div>
      </footer>

      <AssistantDrawer
        key={assistantTab + (isAssistantOpen ? "-open" : "-closed")}
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        gradeMeta={gradeMeta}
        activeTopic={activeTopic}
        activeProblemQuestion={activeProblemQuestion}
        messages={assistantMessages}
        onSendMessage={(text, mode) => sendAssistantMessage(text, mode)}
        isLoading={assistantLoading}
        error={assistantError}
        initialTab={assistantTab}
      />
    </div>
  );
}
