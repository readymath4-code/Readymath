import { useState } from "react";
import { BookMarked, Calculator, MessageSquare, Send, X } from "lucide-react";
import type { AssistantMessage, GradeMeta, MathTopic } from "../types/math";

interface AssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  gradeMeta: GradeMeta;
  activeTopic: MathTopic;
  activeProblemQuestion: string | null;
  messages: AssistantMessage[];
  onSendMessage: (text: string, mode?: "hint" | "explain" | "check" | "chat") => Promise<void>;
  isLoading: boolean;
  error: string | null;
  initialTab?: "chat" | "formulas" | "calculator";
}

function safeEvaluateExpression(expr: string): string {
  const cleaned = expr
    .trim()
    .replace(/,/g, ".")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/\^/g, "**")
    .replace(/sqrt\(([^)]+)\)/gi, "Math.sqrt($1)");

  if (!cleaned) return "";
  if (!/^[0-9+\-*/().\s*Mathsqrt]+$/.test(cleaned)) {
    return "Faqat son va amallarni kiriting";
  }
  try {
    const fn = new Function(`"use strict"; return (${cleaned});`);
    const res = fn();
    if (typeof res !== "number" || !Number.isFinite(res)) {
      return "Hisoblab bo'lmadi";
    }
    return Number.isInteger(res) ? String(res) : Number(res.toFixed(4)).toString();
  } catch {
    return "Ifoda noto'g'ri";
  }
}

export function AssistantDrawer({
  isOpen,
  onClose,
  gradeMeta,
  activeTopic,
  activeProblemQuestion,
  messages,
  onSendMessage,
  isLoading,
  error,
  initialTab = "chat",
}: AssistantDrawerProps) {
  const [tab, setTab] = useState<"chat" | "formulas" | "calculator">(initialTab);
  const [input, setInput] = useState("");
  const [calcInput, setCalcInput] = useState("24 * 5 + 18");
  const calcResult = safeEvaluateExpression(calcInput);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setInput("");
    await onSendMessage(trimmed, "chat");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Matematik Yordamchi"
    >
      <div className="w-full max-w-lg bg-white h-full border-l border-slate-200 flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-slate-900 truncate">
              Matematik Yordamchi
            </h2>
            <p className="text-xs text-slate-500 truncate">
              {gradeMeta.label} · {activeTopic.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yordamchini yopish"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-5 pt-3 pb-2 border-b border-slate-100">
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setTab("chat")}
              className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                tab === "chat"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Suhbat
            </button>
            <button
              type="button"
              onClick={() => setTab("formulas")}
              className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                tab === "formulas"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              Formulalar
            </button>
            <button
              type="button"
              onClick={() => setTab("calculator")}
              className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                tab === "calculator"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              Kalkulyator
            </button>
          </div>
        </div>

        {/* Tab 1: AI Math Tutor Chat */}
        {tab === "chat" && (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {activeProblemQuestion && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                  <div className="text-xs font-medium text-slate-500">Tanlangan mashq</div>
                  <p className="text-xs text-slate-800 leading-relaxed">{activeProblemQuestion}</p>
                </div>
              )}

              {messages.length === 0 ? (
                <div className="space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                    <p className="text-sm font-medium text-slate-900">
                      Salom! Men {gradeMeta.label} bo'yicha matematika yordamchisiman.
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Mavzu tushunchasini sodda qilib tushuntirib berishim, masalaga yo'nalish
                      ko'rsatishim yoki o'zingizning misolingizni tekshirishim mumkin.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-medium text-slate-500">Tezkor savollar</div>
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onSendMessage(
                            `"${activeTopic.title}" mavzusini hayotiy misollar bilan sodda tushuntiring.`,
                            "explain"
                          )
                        }
                        className="text-left px-3.5 py-2.5 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 rounded-lg transition-colors cursor-pointer"
                      >
                        Mavzuni sodda tilda tushuntirib bering
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onSendMessage(
                            activeProblemQuestion
                              ? `Ushbu masalani yechish uchun birinchi qadamni ko'rsating (javobini aytmang): ${activeProblemQuestion}`
                              : `"${activeTopic.title}" bo'yicha masala yechishda eng ko'p uchraydigan xato nima?`,
                            "hint"
                          )
                        }
                        className="text-left px-3.5 py-2.5 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 rounded-lg transition-colors cursor-pointer"
                      >
                        {activeProblemQuestion
                          ? "Joriy masalaga ishora bering (javobsiz)"
                          : "Ko'p uchraydigan xatolar haqida ayting"}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-blue-700 text-white"
                          : "bg-slate-100 text-slate-800 border border-slate-200"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))
              )}

              {isLoading && (
                <div className="text-xs text-slate-500">Yordamchi o'ylamoqda...</div>
              )}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-800">
                  {error}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-white">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Masalangiz yoki savolingizni yozing..."
                  className="flex-1 px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Yuborish"
                  className="px-4 py-2.5 bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 text-white rounded-lg transition-colors inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </>
        )}

        {/* Tab 2: Grade & Topic Formulas */}
        {tab === "formulas" && (
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                {activeTopic.title} — Formulalar
              </h3>
              <div className="space-y-2.5">
                {activeTopic.concept.formulas.map((f) => (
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

            <div className="space-y-3 pt-4 border-t border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900">
                {gradeMeta.label} uchun eslatmalar
              </h3>
              <ul className="space-y-2.5">
                {gradeMeta.helperTips.map((tip, i) => (
                  <li
                    key={i}
                    className="bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-700 leading-relaxed"
                  >
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Tab 3: Quick Calculator */}
        {tab === "calculator" && (
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">
                Matematik ifodani kiriting (masalan: (18 + 12) * 3 yoki sqrt(169))
              </label>
              <input
                type="text"
                value={calcInput}
                onChange={(e) => setCalcInput(e.target.value)}
                className="w-full px-4 py-3 text-base font-mono bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
              />
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between">
              <span className="text-sm text-slate-600">Natija:</span>
              <span className="font-mono text-xl font-semibold tabular-nums text-blue-700">
                {calcResult || "—"}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[
                "7",
                "8",
                "9",
                "/",
                "4",
                "5",
                "6",
                "*",
                "1",
                "2",
                "3",
                "-",
                "0",
                ".",
                "(",
                "+",
                ")",
                "^2",
                "sqrt(",
                "C",
              ].map((btn) => (
                <button
                  key={btn}
                  type="button"
                  onClick={() => {
                    if (btn === "C") {
                      setCalcInput("");
                    } else {
                      setCalcInput((prev) => prev + btn);
                    }
                  }}
                  className="py-2.5 text-sm font-mono font-medium bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  {btn}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
