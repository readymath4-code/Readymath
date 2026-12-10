import type { MathTopic } from "../types/math";

export const CURRICULUM_GRADES_7_TO_11: MathTopic[] = [
  // ===================== 7-SINF =====================
  {
    id: "g7-chiziqli-funksiya",
    grade: 7,
    title: "Chiziqli tenglamalar va y = kx + b funksiya",
    category: "Algebra",
    estimatedMinutes: 15,
    summary: "Bir noma'lumli chiziqli tenglamalarni yechish hamda y = kx + b funksiyaning grafigi va burchak koeffitsiyenti.",
    concept: {
      overview:
        "y = kx + b ko'rinishidagi funksiyaning grafigi koordinata tekisligida to'g'ri chiziq bo'ladi. Bu yerda k chiziqning og'ish burchagini (o'sish/kamayishini), b esa Oy o'qini kesish nuqtasini belgilaydi.",
      keyRules: [
        "Agar k > 0 bo'lsa funksiya o'suvchi, k < 0 bo'lsa kamayuvchi bo'ladi.",
        "Grafik Oy o'qini (0; b) nuqtada kesib o'tadi.",
        "Tenglamada hadni tenglikning bir tomonidan ikkinchisiga o'tkazganda ishorasi qarama-qarshisiga o'zgaradi.",
      ],
      formulas: [
        { name: "Chiziqli funksiya", expression: "y = k·x + b", note: "k — burchak koeffitsiyenti" },
        { name: "Chiziqli tenglama", expression: "a·x + b = 0  ⇒  x = -b / a", note: "a ≠ 0 bo'lganda bitta yechim" },
      ],
      workedExample: {
        problem: "5x - 7 = 2x + 8 tenglamani yeching.",
        steps: [
          "x li hadlarni chapga, sonlarni o'ngga o'tkazamiz: 5x - 2x = 8 + 7.",
          "Soddalashtiramiz: 3x = 15.",
          "Ikkala tomonni 3 ga bo'lamiz: x = 5.",
        ],
        answer: "x = 5",
      },
      visualizer: "linear-graph",
      visualizerTitle: "y = kx + b to'g'ri chiziq grafigi",
      visualizerCaption: "k va b koeffitsiyentlarni o'zgartirib, to'g'ri chiziq qiyaligi va Oy kesish nuqtasini kuzating.",
    },
    exercises: [
      {
        id: "g7-cf-1",
        kind: "test",
        question: "y = 3x - 4 funksiyaning grafigi Oy o'qini qaysi nuqtada kesadi?",
        options: ["(0; 3)", "(0; -4)", "(4; 0)", "(-4; 0)"],
        correctOptionIndex: 1,
        hints: [
          "Oy o'qini kesish nuqtasida x = 0 bo'ladi.",
          "x = 0 ni formulaga qo'ying: y = 3·0 - 4 = -4.",
        ],
        solution: "x = 0 da y = -4, demak nuqta (0; -4).",
      },
      {
        id: "g7-cf-2",
        kind: "masala",
        question: "4(x - 2) = 2x + 6 tenglamani yeching. x nechaga teng?",
        acceptedAnswers: ["7"],
        hints: [
          "Avval qavsni oching: 4x - 8 = 2x + 6.",
          "2x ni chapga, -8 ni o'ngga o'tkazing: 4x - 2x = 6 + 8.",
          "2x = 14 ⇒ x = 7.",
        ],
        solution: "4x - 8 = 2x + 6 ⇒ 2x = 14 ⇒ x = 7.",
      },
      {
        id: "g7-cf-3",
        kind: "masala",
        question: "y = 2x + 5 funksiya x = 4 nuqtada qanday qiymat qabul qiladi?",
        acceptedAnswers: ["13"],
        hints: [
          "x o'rniga 4 ni qo'ying.",
          "y = 2 · 4 + 5 = 13.",
        ],
        solution: "y = 2 · 4 + 5 = 8 + 5 = 13.",
      },
    ],
  },
  {
    id: "g7-uchburchaklar",
    grade: 7,
    title: "Uchburchaklar va burchaklar yig'indisi",
    category: "Geometriya",
    estimatedMinutes: 12,
    summary: "Uchburchak ichki burchaklari yig'indisi, teng yonli uchburchak xossalari va tashqi burchak teoremasi.",
    concept: {
      overview:
        "Har qanday tekis uchburchakning uchta ichki burchagi yig'indisi har doim 180° ga teng. Bu qoida noma'lum burchaklarni topishda asosiy tayanchdir.",
      keyRules: [
        "Uchburchak ichki burchaklari yig'indisi: α + β + γ = 180°.",
        "Teng yonli uchburchakning asosidagi burchaklari o'zaro teng.",
        "Uchburchak tengsizligi: har bir tomon qolgan ikki tomon yig'indisidan kichik.",
      ],
      formulas: [
        { name: "Burchaklar yig'indisi", expression: "α + β + γ = 180°", note: "Har qanday uchburchak uchun" },
        { name: "Teng tomonli uchburchak", expression: "α = β = γ = 60°", note: "Barcha burchaklari teng" },
      ],
      workedExample: {
        problem: "Teng yonli uchburchakning uchidagi burchagi 40°. Asosidagi burchakni toping.",
        steps: [
          "Asosidagi ikki burchak teng, ularni x deb belgilaymiz.",
          "40° + x + x = 180° ⇒ 2x = 140°.",
          "x = 70°.",
        ],
        answer: "70°",
      },
      visualizer: "pythagoras-sim",
      visualizerTitle: "Uchburchak tomonlari va burchaklari",
      visualizerCaption: "To'g'ri burchakli uchburchak misolida katetlar va burchak munosabatini ko'ring.",
    },
    exercises: [
      {
        id: "g7-uch-1",
        kind: "test",
        question: "Uchburchakning ikki burchagi 55° va 75°. Uchinchi burchagini toping.",
        options: ["40°", "50°", "60°", "45°"],
        correctOptionIndex: 1,
        hints: [
          "Uchta burchak yig'indisi 180°.",
          "180° - (55° + 75°) ni hisoblang.",
          "180° - 130° = 50°.",
        ],
        solution: "180° - (55° + 75°) = 180° - 130° = 50°.",
      },
      {
        id: "g7-uch-2",
        kind: "masala",
        question: "To'g'ri burchakli uchburchakning bitta o'tkir burchagi 34°. Ikkinchi o'tkir burchagi necha gradus?",
        acceptedAnswers: ["56", "56°"],
        answerUnit: "°",
        hints: [
          "To'g'ri burchak 90° bo'lgani uchun ikki o'tkir burchak yig'indisi 90° ga teng.",
          "90 - 34 = 56°.",
        ],
        solution: "90° - 34° = 56°.",
      },
      {
        id: "g7-uch-3",
        kind: "masala",
        question: "Teng yonli uchburchakning perimetri 28 sm, asosi 10 sm. Uning yon tomoni necha santimetr?",
        acceptedAnswers: ["9"],
        answerUnit: "sm",
        hints: [
          "Perimetrdan asosni ayirsak, ikkita teng yon tomon yig'indisi qoladi: 28 - 10 = 18.",
          "18 : 2 = 9 sm.",
        ],
        solution: "(28 - 10) : 2 = 18 : 2 = 9 sm.",
      },
    ],
  },

  // ===================== 8-SINF =====================
  {
    id: "g8-kvadrat-tenglamalar",
    grade: 8,
    title: "Kvadrat tenglamalar va Diskriminant",
    category: "Algebra",
    estimatedMinutes: 16,
    summary: "ax² + bx + c = 0 kvadrat tenglamani diskriminant va Viyet teoremasi yordamida yechish.",
    concept: {
      overview:
        "Noma'lumning eng yuqori darajasi 2 bo'lgan tenglama kvadrat tenglama deyiladi. Diskriminant (D) tenglamaning nechta haqiqiy ildizi borligini darhol aniqlab beradi.",
      keyRules: [
        "D > 0 bo'lsa — 2 ta har xil haqiqiy ildiz bor.",
        "D = 0 bo'lsa — 1 ta ildiz (ikkita teng ildiz) bor: x = -b / (2a).",
        "D < 0 bo'lsa — haqiqiy ildizlar yo'q.",
      ],
      formulas: [
        { name: "Diskriminant", expression: "D = b² - 4·a·c", note: "a ≠ 0" },
        { name: "Ildizlar formulasi", expression: "x₁,₂ = (-b ± √D) / (2a)", note: "D ≥ 0 bo'lganda" },
        { name: "Viyet teoremasi (a=1)", expression: "x₁ + x₂ = -p,  x₁ · x₂ = q", note: "x² + px + q = 0 uchun" },
      ],
      workedExample: {
        problem: "x² - 5x + 6 = 0 tenglamani yeching.",
        steps: [
          "Koeffitsiyentlar: a = 1, b = -5, c = 6.",
          "D = (-5)² - 4·1·6 = 25 - 24 = 1.",
          "x₁ = (5 + 1)/2 = 3,  x₂ = (5 - 1)/2 = 2.",
        ],
        answer: "x₁ = 2, x₂ = 3",
      },
      visualizer: "quadratic-graph",
      visualizerTitle: "Parabola y = ax² + bx + c va ildizlar",
      visualizerCaption: "a, b, c ni o'zgartirib, parabolaning Ox o'qini kesish nuqtalari (ildizlar) va diskriminantni kuzating.",
    },
    exercises: [
      {
        id: "g8-kt-1",
        kind: "test",
        question: "2x² - 7x + 3 = 0 tenglamaning diskriminanti nechaga teng?",
        options: ["25", "73", "16", "49"],
        correctOptionIndex: 0,
        hints: [
          "a = 2, b = -7, c = 3.",
          "D = (-7)² - 4 · 2 · 3.",
          "D = 49 - 24 = 25.",
        ],
        solution: "D = (-7)² - 4·2·3 = 49 - 24 = 25.",
      },
      {
        id: "g8-kt-2",
        kind: "masala",
        question: "x² - 7x + 12 = 0 tenglamaning katta ildizini toping.",
        acceptedAnswers: ["4"],
        hints: [
          "Viyet teoremasi bo'yicha: x₁ + x₂ = 7 va x₁ · x₂ = 12.",
          "Yig'indisi 7, ko'paytmasi 12 bo'lgan sonlar 3 va 4.",
          "Katta ildiz: 4.",
        ],
        solution: "Ildizlar 3 va 4. Katta ildiz — 4.",
      },
      {
        id: "g8-kt-3",
        kind: "masala",
        question: "x² + 6x + 9 = 0 tenglamaning yagona ildizini toping.",
        acceptedAnswers: ["-3"],
        hints: [
          "Ifodani qisqa ko'paytirish formulasiga yig'ing: (x + 3)² = 0.",
          "x + 3 = 0 ⇒ x = -3.",
        ],
        solution: "(x + 3)² = 0 ⇒ x = -3.",
      },
    ],
  },
  {
    id: "g8-pifagor",
    grade: 8,
    title: "Pifagor teoremasi",
    category: "Geometriya",
    estimatedMinutes: 14,
    summary: "To'g'ri burchakli uchburchakning katetlari va gipotenuzasi orasidagi bog'liqlik: a² + b² = c².",
    concept: {
      overview:
        "Pifagor teoremasi geometriyaning eng mashhur qoidalaridan biridir: to'g'ri burchakli uchburchakda gipotenuzaning kvadrati katetlar kvadratlari yig'indisiga teng.",
      keyRules: [
        "Gipotenuza (c) — to'g'ri burchak qarshisidagi eng uzun tomon.",
        "Katetlar (a, b) — to'g'ri burchakni hosil qiluvchi ikki tomon.",
        "Mashhur Pifagor uchliklari: (3, 4, 5), (5, 12, 13), (8, 15, 17).",
      ],
      formulas: [
        { name: "Pifagor teoremasi", expression: "c² = a² + b²", note: "c = √(a² + b²)" },
        { name: "Katetni topish", expression: "a = √(c² - b²)", note: "Gipotenuza kvadratidan katet kvadrati ayriladi" },
      ],
      workedExample: {
        problem: "Katetlari 6 sm va 8 sm bo'lgan to'g'ri burchakli uchburchakning gipotenuzasini toping.",
        steps: [
          "c² = 6² + 8² = 36 + 64 = 100.",
          "c = √100 = 10 sm.",
        ],
        answer: "10 sm",
      },
      visualizer: "pythagoras-sim",
      visualizerTitle: "Pifagor uchburchagi simulyatori",
      visualizerCaption: "a va b katetlarni o'zgartirib, gipotenuza uzunligi va yuzini jonli kuzating.",
    },
    exercises: [
      {
        id: "g8-pif-1",
        kind: "test",
        question: "Katetlari 5 sm va 12 sm bo'lgan to'g'ri burchakli uchburchakning gipotenuzasi qancha?",
        options: ["13 sm", "15 sm", "17 sm", "14 sm"],
        correctOptionIndex: 0,
        hints: [
          "c² = 5² + 12² = 25 + 144.",
          "c² = 169 ⇒ c = √169 = 13.",
        ],
        solution: "c = √(25 + 144) = √169 = 13 sm.",
      },
      {
        id: "g8-pif-2",
        kind: "masala",
        question: "Gipotenuzasi 10 m, bitta kateti 6 m bo'lgan uchburchakning ikkinchi katetini toping.",
        acceptedAnswers: ["8"],
        answerUnit: "m",
        hints: [
          "b² = c² - a² = 10² - 6².",
          "b² = 100 - 36 = 64.",
          "b = √64 = 8 m.",
        ],
        solution: "b = √(100 - 36) = √64 = 8 m.",
      },
      {
        id: "g8-pif-3",
        kind: "masala",
        question: "Tomonlari 9 sm va 12 sm bo'lgan to'g'ri to'rtburchakning diagonali necha santimetr?",
        acceptedAnswers: ["15"],
        answerUnit: "sm",
        hints: [
          "Diagonal to'g'ri to'rtburchakni ikkita to'g'ri burchakli uchburchakka ajratadi.",
          "d = √(9² + 12²) = √(81 + 144) = √225.",
          "√225 = 15 sm.",
        ],
        solution: "d = √(81 + 144) = √225 = 15 sm.",
      },
    ],
  },

  // ===================== 9-SINF =====================
  {
    id: "g9-progressiyalar",
    grade: 9,
    title: "Arifmetik va geometrik progressiyalar",
    category: "Sonli ketma-ketliklar",
    estimatedMinutes: 15,
    summary: "Ketma-ketlikning n-hadi va dastlabki n ta had yig'indisini topish formulalari.",
    concept: {
      overview:
        "Arifmetik progressiyada har bir had avvalgisiga doimiy d sonini qo'shish bilan, geometrik progressiyada esa doimiy q soniga ko'paytirish bilan hosil qilinadi.",
      keyRules: [
        "Arifmetik progressiya ayirmasi: d = aₙ₊₁ - aₙ.",
        "Geometrik progressiya maxraji: q = bₙ₊₁ / bₙ.",
        "Yig'indi formulalari yuzlab hadlarni bir zumda qo'shish imkonini beradi.",
      ],
      formulas: [
        { name: "Arifmetik n-had", expression: "aₙ = a₁ + (n - 1)·d", note: "Sₙ = (a₁ + aₙ) / 2 · n" },
        { name: "Geometrik n-had", expression: "bₙ = b₁ · qⁿ⁻¹", note: "Sₙ = b₁·(qⁿ - 1)/(q - 1)" },
      ],
      workedExample: {
        problem: "a₁ = 3, d = 4 bo'lgan arifmetik progressiyaning 10-hadini toping.",
        steps: [
          "Formulani yozamiz: a₁₀ = a₁ + 9·d.",
          "a₁₀ = 3 + 9·4 = 3 + 36 = 39.",
        ],
        answer: "39",
      },
      visualizer: "progression-bars",
      visualizerTitle: "Progressiya hadlari o'sishi",
      visualizerCaption: "Birinchi had va qadamni o'zgartirib, ketma-ketlik hadlari va ularning yig'indisini ko'ring.",
    },
    exercises: [
      {
        id: "g9-pr-1",
        kind: "test",
        question: "5, 9, 13, 17, ... arifmetik progressiyaning 8-hadini toping.",
        options: ["29", "33", "37", "31"],
        correctOptionIndex: 1,
        hints: [
          "a₁ = 5, d = 9 - 5 = 4.",
          "a₈ = 5 + 7 · 4 = 5 + 28 = 33.",
        ],
        solution: "a₈ = 5 + (8 - 1)·4 = 5 + 28 = 33.",
      },
      {
        id: "g9-pr-2",
        kind: "masala",
        question: "1 dan 20 gacha bo'lgan barcha natural sonlar yig'indisini toping.",
        acceptedAnswers: ["210"],
        hints: [
          "a₁ = 1, a₂₀ = 20, n = 20.",
          "S₂₀ = (1 + 20) / 2 · 20.",
          "21 · 10 = 210.",
        ],
        solution: "S₂₀ = (1 + 20) · 20 / 2 = 21 · 10 = 210.",
      },
      {
        id: "g9-pr-3",
        kind: "masala",
        question: "Geometrik progressiyada b₁ = 2, q = 3. Uning 4-hadi nechaga teng?",
        acceptedAnswers: ["54"],
        hints: [
          "b₄ = b₁ · q³.",
          "b₄ = 2 · 3³ = 2 · 27 = 54.",
        ],
        solution: "b₄ = 2 · 27 = 54.",
      },
    ],
  },
  {
    id: "g9-kvadrat-funksiya",
    grade: 9,
    title: "Kvadrat funksiya va parabola uchi",
    category: "Algebra",
    estimatedMinutes: 14,
    summary: "y = ax² + bx + c funksiyaning uchi koordinatalari, o'sish-kamayish oraliqlari va kvadrat tengsizliklar.",
    concept: {
      overview:
        "Kvadrat funksiyaning grafigi — parabola. Uning shoxlari a > 0 bo'lsa yuqoriga, a < 0 bo'lsa pastga qaraydi. Eng muhim nuqta — parabola uchi (x₀; y₀).",
      keyRules: [
        "Parabola uchining absissasi: x₀ = -b / (2a).",
        "a > 0 da funksiya x₀ nuqtada eng kichik qiymatga erishadi.",
        "Kvadrat tengsizlikni yechishda ildizlar topilib, intervallar usuli qo'llanadi.",
      ],
      formulas: [
        { name: "Parabola uchi", expression: "x₀ = -b / (2a),  y₀ = y(x₀)", note: "Simmetriya o'qi x = x₀" },
      ],
      workedExample: {
        problem: "y = x² - 6x + 11 funksiyaning eng kichik qiymatini toping.",
        steps: [
          "a = 1 > 0, demak eng kichik qiymat parabola uchida bo'ladi.",
          "x₀ = -(-6) / (2·1) = 3.",
          "y₀ = 3² - 6·3 + 11 = 9 - 18 + 11 = 2.",
        ],
        answer: "y_min = 2",
      },
      visualizer: "quadratic-graph",
      visualizerTitle: "Parabola uchi va shoxlari",
      visualizerCaption: "a, b, c qiymatlarini o'zgartirib, parabola uchining joylashuvini kuzating.",
    },
    exercises: [
      {
        id: "g9-kf-1",
        kind: "test",
        question: "y = x² - 4x + 7 parabolaning uchi qaysi nuqtada joylashgan?",
        options: ["(2; 3)", "(-2; 3)", "(2; 7)", "(4; 7)"],
        correctOptionIndex: 0,
        hints: [
          "x₀ = -(-4) / 2 = 2.",
          "y₀ = 2² - 4·2 + 7 = 4 - 8 + 7 = 3.",
        ],
        solution: "x₀ = 2, y₀ = 3. Javob: (2; 3).",
      },
      {
        id: "g9-kf-2",
        kind: "masala",
        question: "y = -x² + 8x - 10 funksiyaning eng katta qiymatini toping.",
        acceptedAnswers: ["6"],
        hints: [
          "a = -1 < 0 bo'lgani uchun shoxlar pastga qaraydi va eng katta qiymat uchida bo'ladi.",
          "x₀ = -8 / (2 · (-1)) = 4.",
          "y₀ = -(4²) + 8·4 - 10 = -16 + 32 - 10 = 6.",
        ],
        solution: "x₀ = 4, y_max = -16 + 32 - 10 = 6.",
      },
    ],
  },

  // ===================== 10-SINF =====================
  {
    id: "g10-trigonometriya",
    grade: 10,
    title: "Trigonometriya asoslari (sin, cos, tg)",
    category: "Trigonometriya",
    estimatedMinutes: 16,
    summary: "Birlik aylana, radian o'lchovi, sin α va cos α qiymatlari hamda asosiy trigonometrik ayniyat.",
    concept: {
      overview:
        "Radiusi 1 ga teng birlik aylanada α burchakka mos nuqtaning x koordinatasi cos α ga, y koordinatasi esa sin α ga teng. Bu barcha trigonometrik formulalarning poydevoridir.",
      keyRules: [
        "sin α va cos α qiymatlari har doim [-1; 1] oraliqda bo'ladi.",
        "180° = π radian, 90° = π/2, 60° = π/3, 45° = π/4, 30° = π/6.",
        "tg α = sin α / cos α (cos α ≠ 0).",
      ],
      formulas: [
        { name: "Asosiy ayniyat", expression: "sin²α + cos²α = 1", note: "Birlik aylana tenglamasi x² + y² = 1 dan kelib chiqadi" },
        { name: "Tangens", expression: "tg α = sin α / cos α", note: "ctg α = cos α / sin α" },
      ],
      workedExample: {
        problem: "Agar sin α = 3/5 va α I chorakda bo'lsa, cos α ni toping.",
        steps: [
          "cos²α = 1 - sin²α = 1 - (3/5)² = 1 - 9/25 = 16/25.",
          "I chorakda cos α > 0, shuning uchun cos α = 4/5.",
        ],
        answer: "4/5 (yoki 0.8)",
      },
      visualizer: "unit-circle",
      visualizerTitle: "Interaktiv birlik aylana (cos α, sin α)",
      visualizerCaption: "Burchak α ni aylantirib, birlik aylanadagi sin α (vertikal) va cos α (gorizontal) qiymatlarini kuzating.",
    },
    exercises: [
      {
        id: "g10-tr-1",
        kind: "test",
        question: "2·sin(30°) + cos(60°) ifodaning qiymati nechaga teng?",
        options: ["1", "1.5", "2", "0.5"],
        correctOptionIndex: 1,
        hints: [
          "Jadvaldan: sin(30°) = 0.5 va cos(60°) = 0.5.",
          "2 · 0.5 + 0.5 = 1 + 0.5 = 1.5.",
        ],
        solution: "2 · 0.5 + 0.5 = 1.5.",
      },
      {
        id: "g10-tr-2",
        kind: "masala",
        question: "sin²(40°) + cos²(40°) + 5 ifodaning qiymatini toping.",
        acceptedAnswers: ["6"],
        hints: [
          "Asosiy trigonometrik ayniyatga ko'ra har qanday α uchun sin²α + cos²α = 1.",
          "1 + 5 = 6.",
        ],
        solution: "sin²(40°) + cos²(40°) = 1, demak 1 + 5 = 6.",
      },
      {
        id: "g10-tr-3",
        kind: "test",
        question: "π / 3 radian necha gradusga teng?",
        options: ["30°", "45°", "60°", "90°"],
        correctOptionIndex: 2,
        hints: [
          "π = 180° ekanini eslang.",
          "180° / 3 = 60°.",
        ],
        solution: "180° / 3 = 60°.",
      },
    ],
  },
  {
    id: "g10-logarifmlar",
    grade: 10,
    title: "Logarifmlar va ko'rsatkichli tenglamalar",
    category: "Algebra va analiz",
    estimatedMinutes: 15,
    summary: "Logarifm ta'rifi, asosiy xossalari hamda ko'rsatkichli va logarifmik tenglamalarni yechish.",
    concept: {
      overview:
        "logₐ(b) — a sonini b ga teng qilish uchun nechanchi darajaga ko'tarish kerakligini ko'rsatuvchi ko'rsatkichdir. Masalan, 2³ = 8 bo'lgani uchun log₂(8) = 3.",
      keyRules: [
        "Asos a > 0, a ≠ 1 va logarifm ostidagi son b > 0 bo'lishi shart.",
        "Ko'paytmaning logarifmi logarifmlar yig'indisiga teng.",
        "Bo'linmaning logarifmi logarifmlar ayirmasiga teng.",
      ],
      formulas: [
        { name: "Ta'rif", expression: "logₐ(b) = c  ⇔  aᶜ = b", note: "logₐ(1) = 0,  logₐ(a) = 1" },
        { name: "Asosiy xossalar", expression: "logₐ(x·y) = logₐx + logₐy", note: "logₐ(xᵏ) = k·logₐx" },
      ],
      workedExample: {
        problem: "log₃(27) + log₂(16) ni hisoblang.",
        steps: [
          "3³ = 27 bo'lgani uchun log₃(27) = 3.",
          "2⁴ = 16 bo'lgani uchun log₂(16) = 4.",
          "3 + 4 = 7.",
        ],
        answer: "7",
      },
      visualizer: "progression-bars",
      visualizerTitle: "Ko'rsatkichli o'sish modeli",
      visualizerCaption: "Daraja oshishi bilan qiymat qanchalik tez o'sishini kuzating.",
    },
    exercises: [
      {
        id: "g10-log-1",
        kind: "test",
        question: "log₅(125) nechaga teng?",
        options: ["2", "3", "4", "5"],
        correctOptionIndex: 1,
        hints: [
          "5 ning nechanchi darajasi 125 ga teng?",
          "5¹ = 5, 5² = 25, 5³ = 125.",
        ],
        solution: "5³ = 125 bo'lgani uchun log₅(125) = 3.",
      },
      {
        id: "g10-log-2",
        kind: "masala",
        question: "2ˣ⁺¹ = 32 tenglamani yeching. x nechaga teng?",
        acceptedAnswers: ["4"],
        hints: [
          "32 ni 2 ning darajasi ko'rinishida yozing: 32 = 2⁵.",
          "Asoslar teng, demak x + 1 = 5.",
          "x = 4.",
        ],
        solution: "2ˣ⁺¹ = 2⁵ ⇒ x + 1 = 5 ⇒ x = 4.",
      },
      {
        id: "g10-log-3",
        kind: "masala",
        question: "log₂(x - 3) = 3 tenglamaning ildizini toping.",
        acceptedAnswers: ["11"],
        hints: [
          "Logarifm ta'rifidan foydalaning: x - 3 = 2³.",
          "x - 3 = 8 ⇒ x = 11.",
        ],
        solution: "x - 3 = 2³ = 8 ⇒ x = 11.",
      },
    ],
  },

  // ===================== 11-SINF =====================
  {
    id: "g11-hosila",
    grade: 11,
    title: "Hosila va urinma tenglamasi",
    category: "Matematik analiz",
    estimatedMinutes: 16,
    summary: "Funksiyaning o'zgarish tezligi — hosila, hosila olish qoidalari va grafik urinmasining burchak koeffitsiyenti.",
    concept: {
      overview:
        "Funksiya hosilasi f'(x₀) berilgan nuqtada funksiyaning qanchalik tez o'zgarishini va grafik urinmasining Ox o'qi bilan hosil qilgan burchagi tangensini (k = f'(x₀)) bildiradi.",
      keyRules: [
        "O'zgarmas sonning hosilasi nolga teng: (C)' = 0.",
        "Darajali funksiya hosilasi: (xⁿ)' = n · xⁿ⁻¹.",
        "f'(x) > 0 oraliqda funksiya o'sadi, f'(x) < 0 oraliqda kamayadi.",
      ],
      formulas: [
        { name: "Daraja hosilasi", expression: "(xⁿ)' = n · xⁿ⁻¹", note: "(x²)' = 2x, (x³)' = 3x²" },
        { name: "Urinma burchak koeff.", expression: "k = f'(x₀)", note: "y = f(x₀) + f'(x₀)(x - x₀)" },
      ],
      workedExample: {
        problem: "f(x) = x³ - 4x + 5 funksiyaning x₀ = 2 nuqtadagi hosilasini toping.",
        steps: [
          "Hosila olamiz: f'(x) = 3x² - 4.",
          "x₀ = 2 ni qo'yamiz: f'(2) = 3·(2²) - 4 = 12 - 4 = 8.",
        ],
        answer: "8",
      },
      visualizer: "derivative-tangent",
      visualizerTitle: "f(x) = x² va nuqtadagi urinma chiziq",
      visualizerCaption: "x₀ nuqtasini siljitib, urinma qiyaligi k = f'(x₀) qanday o'zgarishini ko'ring.",
    },
    exercises: [
      {
        id: "g11-hos-1",
        kind: "test",
        question: "f(x) = 3x² - 6x + 4 funksiyaning hosilasi f'(x) qaysi javobda to'g'ri berilgan?",
        options: ["3x - 6", "6x - 6", "6x + 4", "x³ - 3x²"],
        correctOptionIndex: 1,
        hints: [
          "(3x²)' = 3 · 2x = 6x.",
          "(-6x)' = -6 va (4)' = 0.",
        ],
        solution: "f'(x) = 6x - 6.",
      },
      {
        id: "g11-hos-2",
        kind: "masala",
        question: "f(x) = x² - 8x + 15 funksiyaning kritik (ekstremum) nuqtasi x₀ ni toping.",
        acceptedAnswers: ["4"],
        hints: [
          "Kritik nuqtada f'(x) = 0 bo'ladi.",
          "f'(x) = 2x - 8 = 0.",
          "2x = 8 ⇒ x = 4.",
        ],
        solution: "f'(x) = 2x - 8 = 0 ⇒ x₀ = 4.",
      },
      {
        id: "g11-hos-3",
        kind: "masala",
        question: "f(x) = x³ + 2x funksiyaning x₀ = 1 nuqtadagi urinmasining burchak koeffitsiyentini (k) toping.",
        acceptedAnswers: ["5"],
        hints: [
          "k = f'(1) formulasidan foydalaning.",
          "f'(x) = 3x² + 2.",
          "f'(1) = 3·1 + 2 = 5.",
        ],
        solution: "f'(x) = 3x² + 2 ⇒ k = f'(1) = 3 + 2 = 5.",
      },
    ],
  },
  {
    id: "g11-integral-ehtimollik",
    grade: 11,
    title: "Boshlang'ich funksiya, integral va ehtimollik",
    category: "Analiz va ehtimollik",
    estimatedMinutes: 16,
    summary: "Nyuton–Leybnits formulasi bilan aniq integralni hisoblash hamda hodisaning klassik ehtimolligi P(A) = m/n.",
    concept: {
      overview:
        "Aniq integral egri chiziqli trapetsiya yuzini hisoblashga xizmat qiladi. Ehtimollar nazariyasi esa tasodifiy hodisaning ro'y berish imkoniyatini 0 dan 1 gacha son bilan baholaydi.",
      keyRules: [
        "Nyuton–Leybnits formulasi: ∫ₐᵇ f(x)dx = F(b) - F(a), bu yerda F'(x) = f(x).",
        "xⁿ ning boshlang'ich funksiyasi: xⁿ⁺¹ / (n + 1).",
        "Hodisa ehtimolligi P(A) = m / n, bu yerda m — qulay holatlar, n — barcha teng imkoniyatli holatlar soni.",
      ],
      formulas: [
        { name: "Nyuton–Leybnits", expression: "∫ₐᵇ f(x)dx = F(b) - F(a)", note: "Egri chiziqli trapetsiya yuzi" },
        { name: "Klassik ehtimollik", expression: "P(A) = m / n", note: "0 ≤ P(A) ≤ 1" },
      ],
      workedExample: {
        problem: "∫₀² 3x² dx aniq integralni hisoblang.",
        steps: [
          "3x² ning boshlang'ich funksiyasi: F(x) = x³.",
          "F(2) - F(0) = 2³ - 0³ = 8 - 0 = 8.",
        ],
        answer: "8",
      },
      visualizer: "derivative-tangent",
      visualizerTitle: "Funksiya egri chizig'i va o'zgarishi",
      visualizerCaption: "Parabola ostidagi geometrik maydon va urinma o'zgarishini tahlil qiling.",
    },
    exercises: [
      {
        id: "g11-ie-1",
        kind: "test",
        question: "Qutida 4 ta oq va 6 ta qora shar bor. Tasodifan olingan 1 ta sharning oq bo'lish ehtimolligi qancha?",
        options: ["0.6", "0.4", "0.25", "0.5"],
        correctOptionIndex: 1,
        hints: [
          "Jami sharlar soni n = 4 + 6 = 10.",
          "Oq sharlar soni m = 4.",
          "P(A) = 4 / 10 = 0.4.",
        ],
        solution: "P = 4 / (4 + 6) = 4 / 10 = 0.4.",
      },
      {
        id: "g11-ie-2",
        kind: "masala",
        question: "∫₁³ 2x dx aniq integralning qiymatini toping.",
        acceptedAnswers: ["8"],
        hints: [
          "2x ning boshlang'ich funksiyasi F(x) = x².",
          "F(3) - F(1) = 3² - 1².",
          "9 - 1 = 8.",
        ],
        solution: "F(x) = x² ⇒ 3² - 1² = 9 - 1 = 8.",
      },
      {
        id: "g11-ie-3",
        kind: "masala",
        question: "O'yin zarrachasi (kubik) bir marta tashlandi. Juft ochko tushish ehtimolligini o'nli kasrda yozing.",
        acceptedAnswers: ["0.5", "0,5"],
        hints: [
          "Jami holatlar: {1, 2, 3, 4, 5, 6}, n = 6.",
          "Juft sonlar: {2, 4, 6}, m = 3.",
          "P = 3 / 6 = 0.5.",
        ],
        solution: "P = 3 / 6 = 0.5.",
      },
    ],
  },
];
