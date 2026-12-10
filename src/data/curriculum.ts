import type { GradeMeta, MathTopic } from "../types/math";
import { CURRICULUM_GRADES_1_TO_6 } from "./curriculumPart1";
import { CURRICULUM_GRADES_7_TO_11 } from "./curriculumPart2";

export const GRADES: GradeMeta[] = [
  {
    grade: 1,
    label: "1-sinf",
    band: "boshlangich",
    bandLabel: "Boshlang'ich sinf",
    focus: "100 ichida qo'shish, ayirish, sonlarni taqqoslash va sodda matnli masalalar",
    helperTips: [
      "O'nlik va birliklarni ajratib hisoblang: 27 + 15 = (20+10) + (7+5).",
      "Taqqoslashda belgining ochiq tomoni har doim katta songa qaraydi.",
      "«Nechta ortiq» deyilsa qo'shing, «qancha qoldi» deyilsa ayiring.",
    ],
  },
  {
    grade: 2,
    label: "2-sinf",
    band: "boshlangich",
    bandLabel: "Boshlang'ich sinf",
    focus: "Ko'paytirish va bo'lish jadvali, kvadrat va to'g'ri to'rtburchak perimetri",
    helperTips: [
      "Ko'paytirishda o'rin almashadi: 7 · 8 = 8 · 7 = 56.",
      "Kvadratning 4 ta teng tomoni bor: P = 4 · a.",
      "To'g'ri to'rtburchak perimetri: P = 2 · (a + b).",
    ],
  },
  {
    grade: 3,
    label: "3-sinf",
    band: "boshlangich",
    bandLabel: "Boshlang'ich sinf",
    focus: "Amallar tartibi, qavsli ifodalar, uzunlik, massa va vaqt birliklari",
    helperTips: [
      "Avval qavs ichidagi amal, keyin ko'paytirish/bo'lish, oxirida qo'shish/ayirish bajariladi.",
      "1 m = 100 sm, 1 kg = 1000 g, 1 soat = 60 minut.",
      "Har xil birlikdagi kattaliklarni avval bir xil birlikka o'tkazing.",
    ],
  },
  {
    grade: 4,
    label: "4-sinf",
    band: "boshlangich",
    bandLabel: "Boshlang'ich sinf",
    focus: "Tezlik-vaqt-masofa masalalari (S = v · t) va shakllar yuzini hisoblash",
    helperTips: [
      "Uchlik qoidasi: S = v · t,  v = S : t,  t = S : v.",
      "To'g'ri to'rtburchak yuzi: S = a · b (kvadrat birliklarda).",
      "Qarama-qarshi harakatda tezliklar qo'shiladi: v₁ + v₂.",
    ],
  },
  {
    grade: 5,
    label: "5-sinf",
    band: "orta",
    bandLabel: "O'rta sinf",
    focus: "Oddiy kasrlar, umumiy maxraj, o'nli kasrlar ustida amallar",
    helperTips: [
      "Bir xil maxrajli kasrlarni qo'shganda faqat suratlar qo'shiladi.",
      "Sonning kasrini topish: sonni maxrajga bo'lib, suratga ko'paytiring.",
      "O'nli kasrlarni qo'shishda vergul ostiga vergul tushishi kerak.",
    ],
  },
  {
    grade: 6,
    label: "6-sinf",
    band: "orta",
    bandLabel: "O'rta sinf",
    focus: "Proporsiya, foizlar, musbat va manfiy sonlar hamda son moduli",
    helperTips: [
      "Proporsiyada chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng: ad = bc.",
      "p% = p / 100. Sonning p% i = Son · p / 100.",
      "Son moduli hech qachon manfiy bo'lmaydi: |-a| = a.",
    ],
  },
  {
    grade: 7,
    label: "7-sinf",
    band: "orta",
    bandLabel: "O'rta sinf",
    focus: "Chiziqli tenglamalar, y = kx + b funksiya va uchburchak burchaklari",
    helperTips: [
      "Hadni tenglikning narigi tomoniga o'tkazganda ishorasi o'zgaradi.",
      "y = kx + b da k qiyalikni, b esa Oy kesish nuqtasini bildiradi.",
      "Uchburchakning ichki burchaklari yig'indisi har doim 180°.",
    ],
  },
  {
    grade: 8,
    label: "8-sinf",
    band: "orta",
    bandLabel: "O'rta sinf",
    focus: "Kvadrat tenglamalar, diskriminant, Viyet va Pifagor teoremalari",
    helperTips: [
      "D = b² - 4ac. D > 0 bo'lsa 2 ta ildiz, D = 0 da 1 ta ildiz, D < 0 da ildiz yo'q.",
      "x² + px + q = 0 da x₁ + x₂ = -p va x₁ · x₂ = q.",
      "To'g'ri burchakli uchburchakda gipotenuza: c = √(a² + b²).",
    ],
  },
  {
    grade: 9,
    label: "9-sinf",
    band: "orta",
    bandLabel: "O'rta sinf",
    focus: "Arifmetik/geometrik progressiyalar, parabola uchi va kvadrat tengsizliklar",
    helperTips: [
      "Arifmetik progressiyada aₙ = a₁ + (n - 1)d.",
      "Yig'indi: Sₙ = (a₁ + aₙ) / 2 · n.",
      "Parabola uchining koordinatasi: x₀ = -b / (2a).",
    ],
  },
  {
    grade: 10,
    label: "10-sinf",
    band: "yuqori",
    bandLabel: "Yuqori sinf",
    focus: "Trigonometriya, birlik aylana, logarifmlar va ko'rsatkichli tenglamalar",
    helperTips: [
      "Asosiy trigonometrik ayniyat: sin²α + cos²α = 1.",
      "π radian = 180°, π/3 = 60°, π/4 = 45°, π/6 = 30°.",
      "Logarifm ta'rifi: logₐ(b) = c ⇔ aᶜ = b (a > 0, a ≠ 1, b > 0).",
    ],
  },
  {
    grade: 11,
    label: "11-sinf",
    band: "yuqori",
    bandLabel: "Yuqori sinf",
    focus: "Hosila, urinma tenglamasi, aniq integral va ehtimollar nazariyasi",
    helperTips: [
      "Daraja hosilasi: (xⁿ)' = n · xⁿ⁻¹; urinma burchak koeffitsiyenti k = f'(x₀).",
      "Nyuton–Leybnits: ∫ₐᵇ f(x)dx = F(b) - F(a).",
      "Klassik ehtimollik: P(A) = m / n (qulay holatlar / barcha holatlar).",
    ],
  },
];

export const ALL_TOPICS: MathTopic[] = [
  ...CURRICULUM_GRADES_1_TO_6,
  ...CURRICULUM_GRADES_7_TO_11,
];

export function getGradeMeta(grade: number): GradeMeta {
  return GRADES.find((g) => g.grade === grade) ?? GRADES[0];
}

export function getTopicsByGrade(grade: number): MathTopic[] {
  return ALL_TOPICS.filter((t) => t.grade === grade);
}

export function getTopicById(id: string): MathTopic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}
