import { ArrowRight, BookOpen, CheckCircle2, HelpCircle } from "lucide-react";
import type { GradeMeta, MathTopic } from "../types/math";
import { ConceptVisualizer } from "./ConceptVisualizer";

interface ConceptViewProps {
  topic: MathTopic;
  gradeMeta: GradeMeta;
  isStudied: boolean;
  onProceedToExercises: () => void;
  onOpenAssistant: (prompt?: string) => void;
}

export function ConceptView({
  topic,
  gradeMeta,
  isStudied,
  onProceedToExercises,
  onOpenAssistant,
}: ConceptViewProps) {
  const { concept } = topic;

  return (
    <section id="mavzu-tushunchasi" className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{gradeMeta.label}</span>
              <span aria-hidden="true">·</span>
              <span>{topic.category}</span>
              <span aria-hidden="true">·</span>
              <span>1-bosqich: Mashqlardan oldingi tushuncha</span>
              {isStudied && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    O'rganildi
                  </span>
                </>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
              {topic.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                onOpenAssistant(
                  `"${topic.title}" mavzusini ${gradeMeta.label} o'quvchisi uchun hayotiy misol bilan sodda tushuntirib bering.`
                )
              }
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-blue-700" />
              Sodda tushuntirish
            </button>
            <button
              type="button"
              onClick={onProceedToExercises}
              className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mashqlarni boshlash
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
          {/* Left column: Concept Prose, Rules, Formulas, Worked Example */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <BookOpen className="w-4 h-4 text-blue-700" />
                <span>Asosiy tushuncha</span>
              </div>
              <p className="text-[15px] leading-relaxed text-slate-700 max-w-prose">
                {concept.overview}
              </p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900">Eslab qolish kerak bo'lgan qoidalar</h3>
              <ul className="space-y-2">
                {concept.keyRules.map((rule, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5 tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {concept.formulas.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-slate-900">Muhim formulalar</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {concept.formulas.map((f) => (
                    <div
                      key={f.name}
                      className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1"
                    >
                      <div className="text-xs font-medium text-slate-500">{f.name}</div>
                      <div className="font-mono text-sm font-semibold text-slate-900">
                        {f.expression}
                      </div>
                      <div className="text-xs text-slate-600">{f.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">Ishlangan namuna</h3>
                <span className="text-xs text-slate-500">Bosqichma-bosqich</span>
              </div>
              <p className="text-sm font-medium text-slate-900">{concept.workedExample.problem}</p>
              <ol className="space-y-1.5 text-sm text-slate-700">
                {concept.workedExample.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-slate-400 mt-0.5 tabular-nums">
                      {i + 1})
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-sm">
                <span className="text-slate-600">Javob:</span>
                <span className="font-mono font-semibold text-emerald-700">
                  {concept.workedExample.answer}
                </span>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Visualizer & Next Step */}
          <div className="lg:col-span-6 space-y-5">
            <ConceptVisualizer
              key={topic.id}
              type={concept.visualizer}
              title={concept.visualizerTitle}
              caption={concept.visualizerCaption}
            />

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-semibold text-slate-900">
                  Mavzu tushunarli bo'ldimi?
                </div>
                <p className="text-xs text-slate-600">
                  Endi {topic.exercises.length} ta test va masalalarni yechib, bilimingizni tekshiring.
                </p>
              </div>
              <button
                type="button"
                onClick={onProceedToExercises}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Test va masalalarga o'tish
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
