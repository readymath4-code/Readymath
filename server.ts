import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY muhit o'zgaruvchisi topilmadi.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

interface AssistantRequestBody {
  grade?: number;
  topicTitle?: string;
  problemQuestion?: string;
  userMessage?: string;
  mode?: "hint" | "explain" | "check" | "chat";
  history?: Array<{ role: "user" | "assistant"; text: string }>;
}

interface GenerateExerciseBody {
  grade?: number;
  topicTitle?: string;
  topicSummary?: string;
  kind?: "test" | "masala";
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/assistant", async (req, res) => {
    try {
      const body = (req.body || {}) as AssistantRequestBody;
      const userMessage = (body.userMessage || "").trim();
      if (!userMessage) {
        res.status(400).json({ error: "Savol matnini kiriting." });
        return;
      }

      const ai = getAiClient();
      const gradeLabel = body.grade ? `${body.grade}-sinf` : "maktab";
      const topicContext = body.topicTitle ? `Mavzu: "${body.topicTitle}".` : "";
      const problemContext = body.problemQuestion
        ? `Joriy mashq/masala: "${body.problemQuestion}".`
        : "";

      const modeInstruction =
        body.mode === "hint"
          ? "O'quvchiga javobni to'g'ridan-to'g'ri aytmasdan, 2-3 ta aniq bosqichli ishora (yo'nalish) bering."
          : body.mode === "check"
            ? "O'quvchining yechimi yoki fikrini tekshiring, to'g'ri joyini maqtang va xatosi bo'lsa muloyimlik bilan tuzating."
            : "Mavzuni yoki masalani sodda, tushunarli o'zbek tilida bosqichma-bosqich tushuntiring.";

      const systemInstruction = [
        `Siz ${gradeLabel} o'quvchilari uchun mehribon va aniq matematika o'qituvchisisiz (Matematika Maktabi Yordamchisi).`,
        "Faqat o'zbek tilida (lotin yozuvida) javob bering.",
        "Matematik formulalarni tushunarli yozing (masalan: x² + 5x + 6 = 0, √16 = 4, S = a · b).",
        "Javobni ortiqcha uzun qilmang: qisqa kirish, aniq qadamlar va xulosa shaklida tuzing.",
        modeInstruction,
      ].join(" ");

      const historyLines = (body.history || [])
        .slice(-6)
        .map((m) => `${m.role === "user" ? "O'quvchi" : "Yordamchi"}: ${m.text}`)
        .join("\n");

      const prompt = [
        topicContext,
        problemContext,
        historyLines ? `Oldingi suhbat:\n${historyLines}` : "",
        `O'quvchi savoli: ${userMessage}`,
      ]
        .filter(Boolean)
        .join("\n\n");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = (response.text || "").trim();
      if (!reply) {
        res.status(502).json({ error: "Yordamchi bo'sh javob qaytardi. Qayta urinib ko'ring." });
        return;
      }

      res.json({ reply });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Yordamchi bilan bog'lanishda xatolik yuz berdi.";
      res.status(500).json({ error: message });
    }
  });

  app.post("/api/generate-exercise", async (req, res) => {
    try {
      const body = (req.body || {}) as GenerateExerciseBody;
      const grade = Number(body.grade) || 5;
      const topicTitle = (body.topicTitle || "Matematika").trim();
      const topicSummary = (body.topicSummary || "").trim();
      const kind = body.kind === "masala" ? "masala" : "test";

      const ai = getAiClient();

      const prompt = [
        `${grade}-sinf matematika dasturi asosida "${topicTitle}" mavzusi bo'yicha 1 ta yangi ${
          kind === "test" ? "test savoli (4 ta variantli)" : "yechiladigan masala (javobi aniq son yoki qisqa ifoda)"
        } tuzing.`,
        topicSummary ? `Mavzu mazmuni: ${topicSummary}` : "",
        "Til: faqat o'zbek tili (lotin alifbosi).",
        "Matematik hisob-kitoblar 100% to'g'ri va sinf darajasiga mos bo'lsin.",
        kind === "test"
          ? "options massivida aynan 4 ta variant bo'lsin, correctOptionIndex esa to'g'ri variant indeksi (0..3) bo'lsin."
          : "acceptedAnswers massivida to'g'ri javobning asosiy ko'rinishlari bo'lsin (masalan ['12'] yoki ['3.5', '3,5']), options esa bo'sh massiv bo'lsin.",
      ]
        .filter(Boolean)
        .join("\n");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "Siz O'zbekiston maktab dasturi bo'yicha matematika metodistisiz. Har doim aniq tekshirilgan matematik mashq tuzing.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctOptionIndex: { type: Type.INTEGER },
              acceptedAnswers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              answerUnit: { type: Type.STRING },
              hints: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              solution: { type: Type.STRING },
            },
            required: ["question", "options", "acceptedAnswers", "hints", "solution"],
          },
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const raw = (response.text || "").trim();
      const parsed = JSON.parse(raw) as {
        question: string;
        options: string[];
        correctOptionIndex?: number;
        acceptedAnswers: string[];
        answerUnit?: string;
        hints: string[];
        solution: string;
      };

      res.json({
        exercise: {
          id: `ai-${Date.now()}`,
          kind,
          question: parsed.question,
          options: kind === "test" ? parsed.options.slice(0, 4) : undefined,
          correctOptionIndex:
            kind === "test" ? Math.min(Math.max(parsed.correctOptionIndex ?? 0, 0), 3) : undefined,
          acceptedAnswers: kind === "masala" ? parsed.acceptedAnswers : undefined,
          answerUnit: parsed.answerUnit || undefined,
          hints: parsed.hints?.length ? parsed.hints : ["Shartni diqqat bilan o'qing va ma'lumotlarni yozib oling."],
          solution: parsed.solution,
          isGenerated: true,
        },
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Yangi mashq yaratishda xatolik yuz berdi.";
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
