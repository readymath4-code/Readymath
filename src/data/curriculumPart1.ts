import type { MathTopic } from "../types/math";

export const CURRICULUM_GRADES_1_TO_6: MathTopic[] = [
  // ===================== 1-SINF =====================
  {
    id: "g1-qoshish-ayirish",
    grade: 1,
    title: "100 ichida qo'shish va ayirish",
    category: "Arifmetika",
    estimatedMinutes: 10,
    summary: "O'nlik va birliklarni ajratib tez hisoblash hamda son nurida oldinga va orqaga yurish.",
    concept: {
      overview:
        "Ikki xonali sonlarni qo'shishda o'nliklar o'nliklarga, birliklar birliklarga qo'shiladi. Ayirishda esa kattaroq sondan o'nlik va birliklar ketma-ket ayriladi.",
      keyRules: [
        "Qo'shishda avval birliklarni yoki qulay o'nlikni to'ldirib oling (masalan: 8 + 5 = 8 + 2 + 3 = 13).",
        "O'nliklarni alohida, birliklarni alohida hisoblash xatoni kamaytiradi.",
        "Qo'shiluvchilarning o'rni almashgani bilan yig'indi o'zgarmaydi: a + b = b + a.",
      ],
      formulas: [
        { name: "O'rin almashtirish", expression: "a + b = b + a", note: "14 + 25 = 25 + 14" },
        { name: "Tekshirish", expression: "a - b = c  ⇒  c + b = a", note: "Ayirishni qo'shish bilan tekshiramiz" },
      ],
      workedExample: {
        problem: "27 + 15 yig'indisini toping.",
        steps: [
          "Sonlarni o'nlik va birliklarga ajratamiz: 27 = 20 + 7 va 15 = 10 + 5.",
          "O'nliklarni qo'shamiz: 20 + 10 = 30.",
          "Birliklarni qo'shamiz: 7 + 5 = 12.",
          "Natijalarni birlashtiramiz: 30 + 12 = 42.",
        ],
        answer: "42",
      },
      visualizer: "number-line",
      visualizerTitle: "Son nuri ustida qo'shish va ayirish",
      visualizerCaption: "Boshlang'ich son va qadamni surib, son nurida sakrashni kuzating.",
    },
    exercises: [
      {
        id: "g1-qa-1",
        kind: "test",
        question: "34 + 18 yig'indisi nechaga teng?",
        options: ["42", "52", "51", "48"],
        correctOptionIndex: 1,
        hints: [
          "34 va 18 ni o'nlik hamda birliklarga ajrating.",
          "30 + 10 = 40, birliklar: 4 + 8 = 12.",
          "40 + 12 = 52.",
        ],
        solution: "34 + 18 = (30 + 10) + (4 + 8) = 40 + 12 = 52.",
      },
      {
        id: "g1-qa-2",
        kind: "masala",
        question: "Savatda 26 ta qizil va 17 ta yashil olma bor. Savatda jami nechta olma bor?",
        acceptedAnswers: ["43"],
        answerUnit: "ta",
        hints: [
          "Jami olmalar sonini topish uchun qo'shish amalini bajaring.",
          "26 + 17 = (20 + 10) + (6 + 7).",
          "30 + 13 = 43.",
        ],
        solution: "26 + 17 = 43 ta olma.",
      },
      {
        id: "g1-qa-3",
        kind: "test",
        question: "63 - 25 ayirmasini toping.",
        options: ["48", "38", "32", "42"],
        correctOptionIndex: 1,
        hints: [
          "Avval 63 dan 20 ni ayiring: 63 - 20 = 43.",
          "Endi qolgan 43 dan 5 ni ayiring.",
          "43 - 5 = 38.",
        ],
        solution: "63 - 25 = 63 - 20 - 5 = 43 - 5 = 38.",
      },
      {
        id: "g1-qa-4",
        kind: "masala",
        question: "Avtobusda 45 nafar yo'lovchi bor edi. Bekatda 19 kishi tushdi. Nechta yo'lovchi qoldi?",
        acceptedAnswers: ["26"],
        answerUnit: "kishi",
        hints: [
          "Yo'lovchilar kamaygani uchun ayirish amalini bajaramiz.",
          "45 - 19 = 45 - 20 + 1 ko'rinishida hisoblash qulay.",
          "25 + 1 = 26.",
        ],
        solution: "45 - 19 = 26 kishi qoldi.",
      },
    ],
  },
  {
    id: "g1-taqqoslash-masala",
    grade: 1,
    title: "Sonlarni taqqoslash va sodda masalalar",
    category: "Mantiq va hisob",
    estimatedMinutes: 8,
    summary: "Sonlarni katta (>), kichik (<) va teng (=) belgilari yordamida taqqoslash hamda qancha ortiq/kam ekanini topish.",
    concept: {
      overview:
        "Ikki xonali sonlarni taqqoslaganda avval o'nliklar xonasiga qaraladi. Agar o'nliklar teng bo'lsa, birliklar solishtiriladi.",
      keyRules: [
        "Belgining ochiq tomoni har doim katta songa qaraydi: 48 > 39.",
        "«Nechta ortiq» yoki «nechta kam» savollarida kattadan kichik son ayriladi.",
        "Bir xil o'nlikdagi sonlarda birligi kattasi katta bo'ladi: 57 > 53.",
      ],
      formulas: [
        { name: "Farqni topish", expression: "Farq = Katta son - Kichik son", note: "Qancha ortiq yoki kamligini bildiradi" },
        { name: "Taqqoslash belgilari", expression: "> (katta), < (kichik), = (teng)", note: "72 > 68, 19 < 24" },
      ],
      workedExample: {
        problem: "Azizda 18 ta, Nodirda esa undan 7 ta ko'p daftar bor. Nodirda nechta daftar bor?",
        steps: [
          "«7 ta ko'p» degani 18 ga 7 ni qo'shish kerakligini bildiradi.",
          "18 + 7 = 18 + 2 + 5 = 25.",
        ],
        answer: "25 ta daftar",
      },
      visualizer: "number-line",
      visualizerTitle: "Sonlar orasidagi farqni ko'rish",
      visualizerCaption: "Ikki son orasidagi masofani sanab ko'ring.",
    },
    exercises: [
      {
        id: "g1-tm-1",
        kind: "test",
        question: "Qaysi tengsizlik to'g'ri yozilgan?",
        options: ["54 > 61", "39 < 28", "76 > 67", "45 = 54"],
        correctOptionIndex: 2,
        hints: [
          "Har bir juftlikdagi o'nliklar xonasini solishtiring.",
          "76 sonida 7 ta o'nlik, 67 sonida esa 6 ta o'nlik bor.",
          "7 > 6 bo'lgani uchun 76 > 67.",
        ],
        solution: "76 sonining o'nligi (7) 67 sonining o'nligidan (6) katta, demak 76 > 67 to'g'ri.",
      },
      {
        id: "g1-tm-2",
        kind: "masala",
        question: "Birinchi javonda 32 ta, ikkinchi javonda 24 ta kitob bor. Birinchi javonda nechta kitob ko'p?",
        acceptedAnswers: ["8"],
        answerUnit: "ta",
        hints: [
          "«Nechta ko'p» savolini topish uchun kattasidan kichigini ayiring.",
          "32 - 24 ni hisoblang.",
          "32 - 24 = 8.",
        ],
        solution: "32 - 24 = 8 ta kitob ko'p.",
      },
      {
        id: "g1-tm-3",
        kind: "masala",
        question: "Olim 14 ta misol yechdi, Laylo esa undan 9 ta ko'p misol yechdi. Laylo nechta misol yechgan?",
        acceptedAnswers: ["23"],
        answerUnit: "ta",
        hints: [
          "Laylo 9 ta ko'p yechgani uchun 14 ga 9 ni qo'shing.",
          "14 + 9 = 14 + 6 + 3 = 23.",
        ],
        solution: "14 + 9 = 23 ta misol.",
      },
    ],
  },

  // ===================== 2-SINF =====================
  {
    id: "g2-kopaytirish-bolish",
    grade: 2,
    title: "Ko'paytirish va bo'lish jadvali",
    category: "Arifmetika",
    estimatedMinutes: 12,
    summary: "Bir xil qo'shiluvchilarni qisqacha yozish usuli — ko'paytirish va unga teskari bo'lgan bo'lish amali.",
    concept: {
      overview:
        "Ko'paytirish — bir xil sonlarni ko'p marta qo'shishning qulay usulidir. Masalan, 4 + 4 + 4 yig'indisini 4 · 3 deb yozamiz. Bo'lish esa sonni teng qismlarga ajratadi.",
      keyRules: [
        "Ko'paytuvchilar o'rni almashgani bilan ko'paytma o'zgarmaydi: a · b = b · a.",
        "Har qanday sonni 1 ga ko'paytirsa o'zi chiqadi, 0 ga ko'paytirsa 0 chiqadi.",
        "Bo'lish ko'paytirishga teskari amal: agar 6 · 7 = 42 bo'lsa, 42 : 6 = 7.",
      ],
      formulas: [
        { name: "O'rin almashtirish", expression: "a · b = b · a", note: "3 · 8 = 8 · 3 = 24" },
        { name: "Nol xossasi", expression: "a · 0 = 0", note: "Nolga bo'lish mumkin emas!" },
      ],
      workedExample: {
        problem: "Har bir qutida 6 tadan qalam bor. 7 ta qutida jami nechta qalam bor?",
        steps: [
          "7 marta 6 ni qo'shish o'rniga ko'paytiramiz: 6 · 7.",
          "Ko'paytirish jadvalidan: 6 · 7 = 42.",
        ],
        answer: "42 ta qalam",
      },
      visualizer: "area-grid",
      visualizerTitle: "Ko'paytirish panjarasi (Qator × Ustun)",
      visualizerCaption: "Qator va ustunlar sonini o'zgartirib, ko'paytma katakchalar soni ekanini ko'ring.",
    },
    exercises: [
      {
        id: "g2-kb-1",
        kind: "test",
        question: "8 · 7 ko'paytmasi nechaga teng?",
        options: ["54", "56", "48", "64"],
        correctOptionIndex: 1,
        hints: [
          "7 · 7 = 49 ekanini eslang.",
          "49 ga yana bitta 7 ni qo'shing.",
          "49 + 7 = 56.",
        ],
        solution: "8 · 7 = 56.",
      },
      {
        id: "g2-kb-2",
        kind: "masala",
        question: "54 ta konfetni 6 nafar bolaga teng bo'lib berishdi. Har bir bolaga nechtadan konfet tegdi?",
        acceptedAnswers: ["9"],
        answerUnit: "ta",
        hints: [
          "Teng bo'lib berish uchun bo'lish amalini bajaring: 54 : 6.",
          "6 ni nechaga ko'paytirsak 54 chiqadi?",
          "6 · 9 = 54, demak javob 9.",
        ],
        solution: "54 : 6 = 9 ta konfet.",
      },
      {
        id: "g2-kb-3",
        kind: "test",
        question: "9 · 4 + 14 ifodaning qiymatini toping.",
        options: ["48", "50", "46", "52"],
        correctOptionIndex: 1,
        hints: [
          "Avval ko'paytirishni bajaring: 9 · 4.",
          "9 · 4 = 36.",
          "Endi 36 + 14 = 50.",
        ],
        solution: "9 · 4 + 14 = 36 + 14 = 50.",
      },
      {
        id: "g2-kb-4",
        kind: "masala",
        question: "Bir haftada 7 kun bor. 6 haftada necha kun bo'ladi?",
        acceptedAnswers: ["42"],
        answerUnit: "kun",
        hints: [
          "6 haftani 7 kunga ko'paytiring.",
          "6 · 7 = 42.",
        ],
        solution: "6 · 7 = 42 kun.",
      },
    ],
  },
  {
    id: "g2-perimetr",
    grade: 2,
    title: "Perimetr: kvadrat va to'g'ri to'rtburchak",
    category: "Geometriya",
    estimatedMinutes: 10,
    summary: "Geometrik shakllarning barcha tomonlari uzunliklari yig'indisi — perimetrni hisoblash.",
    concept: {
      overview:
        "Perimetr (P) — ko'pburchakning barcha tomonlari uzunliklarining yig'indisidir. Shakl atrofidagi chegara uzunligi ham perimetr deyiladi.",
      keyRules: [
        "Kvadratning barcha 4 tomoni teng: P = 4 · a.",
        "To'g'ri to'rtburchakning qarama-qarshi tomonlari teng: P = 2 · (a + b).",
        "Hisoblashdan oldin barcha tomonlar bir xil birlikda (sm yoki m) ekanini tekshiring.",
      ],
      formulas: [
        { name: "Kvadrat perimetri", expression: "P = 4 · a", note: "a — kvadrat tomoni" },
        { name: "To'g'ri to'rtburchak", expression: "P = 2 · (a + b)", note: "a — bo'yi, b — eni" },
      ],
      workedExample: {
        problem: "Bo'yi 8 sm, eni 5 sm bo'lgan to'g'ri to'rtburchakning perimetrini toping.",
        steps: [
          "Formulani yozamiz: P = 2 · (a + b).",
          "Qiymatlarni qo'yamiz: P = 2 · (8 + 5) = 2 · 13 = 26 sm.",
        ],
        answer: "26 sm",
      },
      visualizer: "area-grid",
      visualizerTitle: "To'g'ri to'rtburchak tomonlari va perimetri",
      visualizerCaption: "Bo'yi va enini o'zgartirib, tashqi chegara (perimetr) qanday o'zgarishini kuzating.",
    },
    exercises: [
      {
        id: "g2-per-1",
        kind: "test",
        question: "Tomoni 7 sm bo'lgan kvadratning perimetri necha santimetr?",
        options: ["14 sm", "21 sm", "28 sm", "49 sm"],
        correctOptionIndex: 2,
        hints: [
          "Kvadratning 4 ta teng tomoni bor.",
          "P = 4 · 7 ni hisoblang.",
          "4 · 7 = 28 sm.",
        ],
        solution: "P = 4 · 7 = 28 sm.",
      },
      {
        id: "g2-per-2",
        kind: "masala",
        question: "Bo'yi 12 m, eni 8 m bo'lgan bog' atrofiga panjara tortildi. Panjara uzunligi necha metr?",
        acceptedAnswers: ["40"],
        answerUnit: "m",
        hints: [
          "Panjara uzunligi bog'ning perimetriga teng.",
          "P = 2 · (12 + 8).",
          "2 · 20 = 40 m.",
        ],
        solution: "P = 2 · (12 + 8) = 40 m.",
      },
      {
        id: "g2-per-3",
        kind: "masala",
        question: "Kvadratning perimetri 36 sm. Uning bitta tomoni necha santimetr?",
        acceptedAnswers: ["9"],
        answerUnit: "sm",
        hints: [
          "Perimetr 4 ta teng tomon yig'indisi: 4 · a = 36.",
          "a = 36 : 4.",
          "36 : 4 = 9 sm.",
        ],
        solution: "a = 36 : 4 = 9 sm.",
      },
    ],
  },

  // ===================== 3-SINF =====================
  {
    id: "g3-amallar-tartibi",
    grade: 3,
    title: "Ko'p xonali sonlar va amallar tartibi",
    category: "Arifmetika",
    estimatedMinutes: 12,
    summary: "Qavsli va qavssiz ifodalarda amallarni to'g'ri ketma-ketlikda bajarish.",
    concept: {
      overview:
        "Murakkab matematik ifodalarni hamma bir xil hisoblashi uchun qat'iy amallar tartibi mavjud. Qavs ichidagi amallar doimo birinchi bajariladi.",
      keyRules: [
        "1-navbatda qavs ichidagi amallar bajariladi.",
        "2-navbatda ko'paytirish va bo'lish chapdan o'ngga qarab bajariladi.",
        "3-navbatda qo'shish va ayirish chapdan o'ngga qarab bajariladi.",
      ],
      formulas: [
        { name: "Tartib qoidasi", expression: "( ... ) → × va ÷ → + va -", note: "Teng darajali amallar chapdan o'ngga bajariladi" },
      ],
      workedExample: {
        problem: "120 - (18 + 12) · 3 ifodani hisoblang.",
        steps: [
          "1-qadam (qavs): 18 + 12 = 30.",
          "2-qadam (ko'paytirish): 30 · 3 = 90.",
          "3-qadam (ayirish): 120 - 90 = 30.",
        ],
        answer: "30",
      },
      visualizer: "number-line",
      visualizerTitle: "Ketma-ket amallar natijasi",
      visualizerCaption: "Son o'qida amallar natijasini tekshirib boring.",
    },
    exercises: [
      {
        id: "g3-at-1",
        kind: "test",
        question: "48 : (12 - 4) + 19 ifodaning qiymati nechaga teng?",
        options: ["23", "25", "15", "27"],
        correctOptionIndex: 1,
        hints: [
          "Avval qavs ichini hisoblang: 12 - 4 = 8.",
          "Keyin bo'lishni bajaring: 48 : 8 = 6.",
          "Oxirida qo'shing: 6 + 19 = 25.",
        ],
        solution: "48 : 8 + 19 = 6 + 19 = 25.",
      },
      {
        id: "g3-at-2",
        kind: "masala",
        question: "340 + 60 · 4 - 80 ifodaning qiymatini toping.",
        acceptedAnswers: ["500"],
        hints: [
          "Avval ko'paytirishni bajaring: 60 · 4 = 240.",
          "So'ng chapdan o'ngga qo'shish va ayirishni bajaring: 340 + 240 - 80.",
          "580 - 80 = 500.",
        ],
        solution: "340 + 240 - 80 = 580 - 80 = 500.",
      },
      {
        id: "g3-at-3",
        kind: "masala",
        question: "Do'kondan har biri 4500 so'mdan 3 ta daftar va 6500 so'mga bitta ruchka olindi. Jami necha so'm to'landi?",
        acceptedAnswers: ["20000", "20 000"],
        answerUnit: "so'm",
        hints: [
          "Avval 3 ta daftar narxini toping: 4500 · 3.",
          "4500 · 3 = 13500 so'm.",
          "13500 + 6500 = 20000 so'm.",
        ],
        solution: "4500 · 3 + 6500 = 13500 + 6500 = 20000 so'm.",
      },
    ],
  },
  {
    id: "g3-olchov-birliklari",
    grade: 3,
    title: "Uzunlik, massa va vaqt birliklari",
    category: "O'lchovlar",
    estimatedMinutes: 10,
    summary: "Metr, kilometr, kilogramm, gramm, soat va minutlarni bir birlikdan boshqasiga o'tkazish.",
    concept: {
      overview:
        "Turli kattaliklarni qo'shish yoki taqqoslash uchun ularni avval bir xil o'lchov birligiga keltirish shart.",
      keyRules: [
        "1 km = 1000 m, 1 m = 100 sm, 1 dm = 10 sm, 1 sm = 10 mm.",
        "1 t = 1000 kg, 1 s (sentner) = 100 kg, 1 kg = 1000 g.",
        "1 soat = 60 minut, 1 minut = 60 sekund, 1 sutka = 24 soat.",
      ],
      formulas: [
        { name: "Uzunlik", expression: "1 m = 100 sm = 1000 mm", note: "1 km = 1000 m" },
        { name: "Vaqt va Massa", expression: "1 soat = 60 min | 1 kg = 1000 g", note: "Soatni minutga o'tkazishda 60 ga ko'paytiriladi" },
      ],
      workedExample: {
        problem: "2 soat 35 minut necha minutga teng?",
        steps: [
          "1 soat = 60 minut, demak 2 soat = 2 · 60 = 120 minut.",
          "120 + 35 = 155 minut.",
        ],
        answer: "155 minut",
      },
      visualizer: "number-line",
      visualizerTitle: "Birliklar shkalasi",
      visualizerCaption: "Kattaliklarni solishtiring va qiymatlarni tekshiring.",
    },
    exercises: [
      {
        id: "g3-ob-1",
        kind: "test",
        question: "3 m 45 sm necha santimetrga teng?",
        options: ["345 sm", "3045 sm", "354 sm", "75 sm"],
        correctOptionIndex: 0,
        hints: [
          "1 metr = 100 sm ekanini eslang.",
          "3 m = 300 sm.",
          "300 + 45 = 345 sm.",
        ],
        solution: "3 · 100 + 45 = 345 sm.",
      },
      {
        id: "g3-ob-2",
        kind: "masala",
        question: "4 kg 250 g olmadan 1 kg 750 g ishlatildi. Qancha gramm olma qoldi?",
        acceptedAnswers: ["2500", "2 500"],
        answerUnit: "g",
        hints: [
          "Ikkala massani ham grammga aylantiring: 4250 g va 1750 g.",
          "4250 - 1750 ni hisoblang.",
          "4250 - 1750 = 2500 g.",
        ],
        solution: "4250 g - 1750 g = 2500 g.",
      },
      {
        id: "g3-ob-3",
        kind: "masala",
        question: "Dars soat 08:30 da boshlanib, 45 minut davom etdi. Dars soat nechada tugaydi (minutlarda 09:15 ko'rinishida emas, 9:15 deb yozing)?",
        acceptedAnswers: ["9:15", "09:15"],
        hints: [
          "8:30 ga 30 minut qo'shsak 9:00 bo'ladi.",
          "45 minutdan yana 15 minut qoladi.",
          "9:00 + 15 minut = 9:15.",
        ],
        solution: "08:30 + 45 min = 9:15.",
      },
    ],
  },

  // ===================== 4-SINF =====================
  {
    id: "g4-harakat-masalalari",
    grade: 4,
    title: "Harakatga doir masalalar (v, t, S)",
    category: "Matnli masalalar",
    estimatedMinutes: 14,
    summary: "Tezlik, vaqt va masofa orasidagi bog'liqlik hamda qarama-qarshi harakat masalalari.",
    concept: {
      overview:
        "Jismning harakatini uchta kattalik tavsiflaydi: bosib o'tilgan yo'l (S), sarflangan vaqt (t) va harakat tezligi (v). Bularning ikkitasi ma'lum bo'lsa, uchinchisini topish mumkin.",
      keyRules: [
        "Masofani topish uchun tezlikni vaqtga ko'paytiring: S = v · t.",
        "Tezlikni topish uchun masofani vaqtga bo'ling: v = S : t.",
        "Qarama-qarshi harakatda yaqinlashish tezligi tezliklar yig'indisiga teng: v₁ + v₂.",
      ],
      formulas: [
        { name: "Masofa", expression: "S = v · t", note: "km = (km/soat) · soat" },
        { name: "Tezlik", expression: "v = S : t", note: "Vaqt birligida bosilgan yo'l" },
        { name: "Vaqt", expression: "t = S : v", note: "Masofani tezlikka bo'lamiz" },
      ],
      workedExample: {
        problem: "Poyezd 75 km/soat tezlik bilan 4 soatda necha kilometr yo'l yuradi?",
        steps: [
          "Berilgan: v = 75 km/soat, t = 4 soat.",
          "Formula: S = v · t.",
          "S = 75 · 4 = 300 km.",
        ],
        answer: "300 km",
      },
      visualizer: "motion-sim",
      visualizerTitle: "Harakat modeli: Tezlik, Vaqt va Masofa",
      visualizerCaption: "Tezlik va vaqt slayderlarini surib, avtomobil bosib o'tadigan masofani jonli ko'ring.",
    },
    exercises: [
      {
        id: "g4-hm-1",
        kind: "test",
        question: "Velosipedchi 45 km yo'lni 3 soatda bosib o'tdi. Uning tezligi qancha?",
        options: ["12 km/soat", "15 km/soat", "18 km/soat", "135 km/soat"],
        correctOptionIndex: 1,
        hints: [
          "Tezlik formulasi: v = S : t.",
          "v = 45 : 3.",
          "45 : 3 = 15 km/soat.",
        ],
        solution: "v = 45 : 3 = 15 km/soat.",
      },
      {
        id: "g4-hm-2",
        kind: "masala",
        question: "Ikki shahar orasidagi masofa 360 km. Avtomobil 90 km/soat tezlik bilan bu masofani necha soatda bosib o'tadi?",
        acceptedAnswers: ["4"],
        answerUnit: "soat",
        hints: [
          "Vaqt formulasi: t = S : v.",
          "t = 360 : 90.",
          "360 : 90 = 4 soat.",
        ],
        solution: "t = 360 : 90 = 4 soat.",
      },
      {
        id: "g4-hm-3",
        kind: "masala",
        question: "Ikki shahardan bir vaqtda bir-biriga qarab 60 km/soat va 80 km/soat tezlikda ikki mashina yo'lga chiqdi. 3 soatdan keyin ular orasidagi masofa 0 ga teng bo'lib uchrashdi. Shaharlar orasidagi masofa necha km?",
        acceptedAnswers: ["420"],
        answerUnit: "km",
        hints: [
          "Qarama-qarshi harakatda yaqinlashish tezligini toping: 60 + 80 = 140 km/soat.",
          "Masofani topish uchun umumiy tezlikni vaqtga ko'paytiring: 140 · 3.",
          "140 · 3 = 420 km.",
        ],
        solution: "S = (60 + 80) · 3 = 140 · 3 = 420 km.",
      },
    ],
  },
  {
    id: "g4-yuz-hisoblash",
    grade: 4,
    title: "To'g'ri to'rtburchak va kvadrat yuzi",
    category: "Geometriya",
    estimatedMinutes: 11,
    summary: "Shakl egallagan tekislik qismi — yuza (S) tushunchasi va kvadrat birliklar (sm², m², ga).",
    concept: {
      overview:
        "Yuza — geometrik shakl ichiga nechta birlik kvadrat sig'ishini ko'rsatadi. Perimetrdan farqli o'laroq, yuza kvadrat birliklarda o'lchanadi.",
      keyRules: [
        "To'g'ri to'rtburchak yuzi bo'yi va enining ko'paytmasiga teng: S = a · b.",
        "Kvadrat yuzi tomonining kvadratiga teng: S = a · a = a².",
        "1 m² = 10 000 sm², 1 gektar (ga) = 10 000 m².",
      ],
      formulas: [
        { name: "To'g'ri to'rtburchak yuzi", expression: "S = a · b", note: "a = S : b" },
        { name: "Kvadrat yuzi", expression: "S = a²", note: "a · a" },
      ],
      workedExample: {
        problem: "Yuzi 48 sm², bo'yi 8 sm bo'lgan to'g'ri to'rtburchakning eni va perimetrini toping.",
        steps: [
          "Enini topamiz: b = S : a = 48 : 8 = 6 sm.",
          "Perimetrini topamiz: P = 2 · (8 + 6) = 2 · 14 = 28 sm.",
        ],
        answer: "eni 6 sm, P = 28 sm",
      },
      visualizer: "area-grid",
      visualizerTitle: "Yuza va birlik kvadratlar panjarasi",
      visualizerCaption: "Bo'yi va enini o'zgartirib, ichidagi kvadratlar soni (S) va chegarani (P) solishtiring.",
    },
    exercises: [
      {
        id: "g4-yh-1",
        kind: "test",
        question: "Tomoni 9 sm bo'lgan kvadratning yuzi nechaga teng?",
        options: ["36 sm²", "18 sm²", "81 sm²", "72 sm²"],
        correctOptionIndex: 2,
        hints: [
          "Kvadrat yuzi S = a · a.",
          "9 · 9 = 81 sm².",
        ],
        solution: "S = 9 · 9 = 81 sm².",
      },
      {
        id: "g4-yh-2",
        kind: "masala",
        question: "Xonaning bo'yi 6 m, eni 4 m. Polga har bir kvadrat metri 50 000 so'm bo'lgan gilam to'shaldi. Jami necha ming so'm sarflandi?",
        acceptedAnswers: ["1200", "1200000"],
        answerUnit: "ming so'm (yoki so'm)",
        hints: [
          "Avval xona yuzini toping: S = 6 · 4 = 24 m².",
          "24 ni 50 mingga ko'paytiring.",
          "24 · 50 = 1200 ming so'm.",
        ],
        solution: "S = 6 · 4 = 24 m². Narxi: 24 · 50 = 1200 ming so'm (1 200 000 so'm).",
      },
      {
        id: "g4-yh-3",
        kind: "masala",
        question: "To'g'ri to'rtburchakning yuzi 72 sm², eni 6 sm. Uning bo'yi necha santimetr?",
        acceptedAnswers: ["12"],
        answerUnit: "sm",
        hints: [
          "a = S : b formulasidan foydalaning.",
          "72 : 6 = 12 sm.",
        ],
        solution: "a = 72 : 6 = 12 sm.",
      },
    ],
  },

  // ===================== 5-SINF =====================
  {
    id: "g5-oddiy-kasrlar",
    grade: 5,
    title: "Oddiy kasrlar va ularni qo'shish",
    category: "Kasrlar",
    estimatedMinutes: 14,
    summary: "Surat va maxraj ma'nosi, to'g'ri va noto'g'ri kasrlar, bir xil hamda har xil maxrajli kasrlarni qo'shish.",
    concept: {
      overview:
        "Oddiy kasr butunning nechta teng qismga bo'linganini (maxraj) va shundan nechtasi olinganini (surat) ko'rsatadi. Bir xil maxrajli kasrlarni qo'shishda faqat suratlar qo'shiladi.",
      keyRules: [
        "Maxraj (pastki son) butun nechta teng bo'lakka bo'linganini bildiradi.",
        "Surat (yuqori son) necha bo'lak olinganini bildiradi.",
        "Har xil maxrajli kasrlarni qo'shishdan oldin umumiy maxrajga keltirish kerak.",
      ],
      formulas: [
        { name: "Bir xil maxraj", expression: "a/c + b/c = (a + b)/c", note: "Maxraj o'zgarmaydi" },
        { name: "Har xil maxraj", expression: "a/b + c/d = (ad + bc) / (bd)", note: "Umumiy maxraj — EKUK(b, d)" },
      ],
      workedExample: {
        problem: "1/3 + 1/6 yig'indisini hisoblang.",
        steps: [
          "3 va 6 uchun eng kichik umumiy maxraj — 6.",
          "1/3 kasrning surat va maxrajini 2 ga ko'paytiramiz: 1/3 = 2/6.",
          "Qo'shamiz: 2/6 + 1/6 = 3/6 = 1/2.",
        ],
        answer: "1/2",
      },
      visualizer: "fraction-bar",
      visualizerTitle: "Kasr bo'laklari ko'rgazmasi",
      visualizerCaption: "Surat va maxrajni o'zgartirib, butunning qancha qismi bo'yalishini va o'nli qiymatini ko'ring.",
    },
    exercises: [
      {
        id: "g5-ok-1",
        kind: "test",
        question: "3/8 + 2/8 yig'indisi nechaga teng?",
        options: ["5/16", "5/8", "6/8", "1/8"],
        correctOptionIndex: 1,
        hints: [
          "Maxrajlar bir xil (8), shuning uchun maxraj o'zgarmaydi.",
          "Suratlarni qo'shing: 3 + 2 = 5.",
          "Natija: 5/8.",
        ],
        solution: "3/8 + 2/8 = (3 + 2)/8 = 5/8.",
      },
      {
        id: "g5-ok-2",
        kind: "masala",
        question: "36 ta o'quvchining 2/3 qismi to'garakka qatnaydi. Nechta o'quvchi to'garakka qatnaydi?",
        acceptedAnswers: ["24"],
        answerUnit: "ta",
        hints: [
          "Sonning kasrini topish uchun sonni maxrajga bo'lib, suratga ko'paytiramiz.",
          "36 : 3 = 12.",
          "12 · 2 = 24.",
        ],
        solution: "(36 : 3) · 2 = 12 · 2 = 24 o'quvchi.",
      },
      {
        id: "g5-ok-3",
        kind: "test",
        question: "1/2 + 1/4 yig'indisi qaysi javobga teng?",
        options: ["2/6", "3/4", "2/4", "1/6"],
        correctOptionIndex: 1,
        hints: [
          "Umumiy maxraj 4 bo'ladi: 1/2 = 2/4.",
          "2/4 + 1/4 = 3/4.",
        ],
        solution: "1/2 + 1/4 = 2/4 + 1/4 = 3/4.",
      },
      {
        id: "g5-ok-4",
        kind: "masala",
        question: "Yo'lning 3/5 qismi asfaltlandi, bu 15 km ga teng. Butun yo'l uzunligi necha kilometr?",
        acceptedAnswers: ["25"],
        answerUnit: "km",
        hints: [
          "3 bo'lak 15 km bo'lsa, 1 bo'lakni topish uchun 15 ni 3 ga bo'ling.",
          "15 : 3 = 5 km (bu 1/5 qism).",
          "Butun yo'l 5 bo'lak: 5 · 5 = 25 km.",
        ],
        solution: "(15 : 3) · 5 = 5 · 5 = 25 km.",
      },
    ],
  },
  {
    id: "g5-onli-kasrlar",
    grade: 5,
    title: "O'nli kasrlar ustida amallar",
    category: "Kasrlar",
    estimatedMinutes: 13,
    summary: "O'nli kasrlarni ustun shaklida qo'shish, ayirish hamda 10, 100 ga ko'paytirish va bo'lish.",
    concept: {
      overview:
        "Maxraji 10, 100, 1000 bo'lgan kasrlar vergul yordamida o'nli kasr ko'rinishida yoziladi. Qo'shish va ayirishda vergul ostiga vergul tushishi shart.",
      keyRules: [
        "Qo'shish/ayirishda vergullarni bir chiziqqa tekislang, yetishmagan xonalarga 0 qo'ying.",
        "10, 100 ga ko'paytirganda vergul o'ngga, bo'lganda esa chapga suriladi.",
        "Ikki o'nli kasrni ko'paytirganda verguldan keyingi xonalar soni qo'shiladi.",
      ],
      formulas: [
        { name: "10 ga ko'paytirish", expression: "2.34 · 10 = 23.4", note: "Vergul 1 xona o'ngga siljiydi" },
        { name: "100 ga bo'lish", expression: "45.6 : 100 = 0.456", note: "Vergul 2 xona chapga siljiydi" },
      ],
      workedExample: {
        problem: "4.75 + 2.8 yig'indisini toping.",
        steps: [
          "2.8 ni 2.80 ko'rinishida yozib olamiz.",
          "Vergul tagiga vergulni qo'yib qo'shamiz: 4.75 + 2.80 = 7.55.",
        ],
        answer: "7.55",
      },
      visualizer: "fraction-bar",
      visualizerTitle: "Kasr va o'nli ko'rinish aloqasi",
      visualizerCaption: "Oddiy kasrning o'nli kasr ko'rinishidagi qiymatini solishtiring.",
    },
    exercises: [
      {
        id: "g5-onk-1",
        kind: "test",
        question: "7.4 - 2.65 ayirmasi nechaga teng?",
        options: ["4.85", "4.75", "5.25", "4.65"],
        correctOptionIndex: 1,
        hints: [
          "7.4 ni 7.40 deb yozing.",
          "7.40 - 2.65 = 4.75.",
        ],
        solution: "7.40 - 2.65 = 4.75.",
      },
      {
        id: "g5-onk-2",
        kind: "masala",
        question: "1 kg shakar 12.5 ming so'm turadi. 4 kg shakar necha ming so'm turadi?",
        acceptedAnswers: ["50"],
        answerUnit: "ming so'm",
        hints: [
          "12.5 ni 4 ga ko'paytiring.",
          "12 · 4 = 48 va 0.5 · 4 = 2.",
          "48 + 2 = 50.",
        ],
        solution: "12.5 · 4 = 50 ming so'm.",
      },
      {
        id: "g5-onk-3",
        kind: "masala",
        question: "0.6 · 0.4 ko'paytmasini hisoblang.",
        acceptedAnswers: ["0.24", "0,24"],
        hints: [
          "Avval 6 · 4 = 24 ni hisoblang.",
          "Ikkala ko'paytuvchida jami 2 ta verguldan keyingi xona bor.",
          "O'ngdan 2 xona ajrating: 0.24.",
        ],
        solution: "0.6 · 0.4 = 0.24.",
      },
    ],
  },

  // ===================== 6-SINF =====================
  {
    id: "g6-foiz-proporsiya",
    grade: 6,
    title: "Nisbat, proporsiya va foizlar",
    category: "Proporsiya va foiz",
    estimatedMinutes: 15,
    summary: "Proporsiyaning asosiy xossasi hamda sonning foizini va foizi bo'yicha sonni topish.",
    concept: {
      overview:
        "Foiz (%) — sonning yuzdan bir qismi demakdir (1% = 0.01). Proporsiya esa ikki nisbatning tengligi bo'lib, ko'plab amaliy masalalarni yechishda eng qulay quroldir.",
      keyRules: [
        "100% — butun sonning o'zi; 50% — yarmi; 25% — choragi; 10% — o'ndan biri.",
        "Proporsiya asosiy xossasi: chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng.",
        "Sonning p foizini topish uchun uni p/100 ga ko'paytiring.",
      ],
      formulas: [
        { name: "Proporsiya xossasi", expression: "a / b = c / d  ⇒  a · d = b · c", note: "Noma'lum hadni topish kaliti" },
        { name: "Sonning foizi", expression: "A ning p% i = A · p / 100", note: "200 ning 15% i = 200 · 0.15 = 30" },
      ],
      workedExample: {
        problem: "Narxi 80 000 so'm bo'lgan ko'ylakka 20% chegirma berildi. Yangi narx qancha?",
        steps: [
          "Chegirma miqdorini topamiz: 80 000 · 20 / 100 = 16 000 so'm.",
          "Yangi narx: 80 000 - 16 000 = 64 000 so'm.",
        ],
        answer: "64 000 so'm",
      },
      visualizer: "percent-scale",
      visualizerTitle: "Interaktiv foiz va ulush shkalasi",
      visualizerCaption: "Butun qiymat va foiz slayderini boshqarib, proporsional ulushni darhol hisoblang.",
    },
    exercises: [
      {
        id: "g6-fp-1",
        kind: "test",
        question: "150 sonining 20% i nechaga teng?",
        options: ["20", "25", "30", "35"],
        correctOptionIndex: 2,
        hints: [
          "20% = 20/100 = 0.2.",
          "150 · 0.2 ni hisoblang.",
          "150 : 5 = 30.",
        ],
        solution: "150 · 20 / 100 = 30.",
      },
      {
        id: "g6-fp-2",
        kind: "masala",
        question: "x / 6 = 10 / 15 proporsiyadan x ni toping.",
        acceptedAnswers: ["4"],
        hints: [
          "Proporsiya xossasiga ko'ra: 15 · x = 6 · 10.",
          "15x = 60.",
          "x = 60 : 15 = 4.",
        ],
        solution: "x = (6 · 10) / 15 = 60 / 15 = 4.",
      },
      {
        id: "g6-fp-3",
        kind: "masala",
        question: "Sinfdagi 30 nafar o'quvchidan 18 nafari qiz bola. Qizlar sinfning necha foizini tashkil qiladi?",
        acceptedAnswers: ["60", "60%"],
        answerUnit: "%",
        hints: [
          "Nisbatni tuzing: 18 / 30.",
          "18 / 30 ni qisqartiring: 3 / 5 = 0.6.",
          "0.6 · 100% = 60%.",
        ],
        solution: "(18 / 30) · 100% = 0.6 · 100% = 60%.",
      },
    ],
  },
  {
    id: "g6-manfiy-sonlar",
    grade: 6,
    title: "Musbat va manfiy sonlar, son moduli",
    category: "Ratsional sonlar",
    estimatedMinutes: 13,
    summary: "Koordinata to'g'ri chizig'ida manfiy sonlar, qarama-qarshi sonlar va modul (|a|) ustida amallar.",
    concept: {
      overview:
        "Noldan chapda joylashgan sonlar manfiy sonlar deb ataladi (masalan: -5°C harorat yoki qarz). Sonning moduli (|a|) uning noldan necha birlik uzoqlikda ekanini bildiradi va hech qachon manfiy bo'lmaydi.",
      keyRules: [
        "Ikki manfiy sonning moduli kattasi kichik hisoblanadi: -10 < -3.",
        "Har xil ishorali sonlarni qo'shganda katta moduldan kichik modul ayriladi va kattasining ishorasi qo'yiladi.",
        "Manfiy sonni manfiy songa ko'paytirganda musbat natija chiqadi: (-a) · (-b) = ab.",
      ],
      formulas: [
        { name: "Modul ta'rifi", expression: "|-7| = 7,  |7| = 7", note: "Masofa doimo ≥ 0" },
        { name: "Ishoralar qoidasi", expression: "(-) · (-) = (+),  (-) · (+) = (-)", note: "Bo'lishda ham xuddi shunday" },
      ],
      workedExample: {
        problem: "-14 + 9 - (-5) ifodani hisoblang.",
        steps: [
          "Minus minusni plyusga aylantiradi: -(-5) = +5.",
          "-14 + 9 = -5.",
          "-5 + 5 = 0.",
        ],
        answer: "0",
      },
      visualizer: "number-line",
      visualizerTitle: "Manfiy va musbat sonlar o'qi",
      visualizerCaption: "Noldan chap va o'ng tomondagi sakrashlarni kuzating.",
    },
    exercises: [
      {
        id: "g6-ms-1",
        kind: "test",
        question: "-12 + 7 - 5 ifodaning qiymati nechaga teng?",
        options: ["0", "-10", "-14", "10"],
        correctOptionIndex: 1,
        hints: [
          "Avval -12 + 7 = -5 ni hisoblang.",
          "Endi -5 - 5 = -10.",
        ],
        solution: "-12 + 7 - 5 = -5 - 5 = -10.",
      },
      {
        id: "g6-ms-2",
        kind: "masala",
        question: "|-8| + |-3| - |5| ifodaning qiymatini toping.",
        acceptedAnswers: ["6"],
        hints: [
          "|-8| = 8, |-3| = 3, |5| = 5.",
          "8 + 3 - 5 = 6.",
        ],
        solution: "8 + 3 - 5 = 6.",
      },
      {
        id: "g6-ms-3",
        kind: "masala",
        question: "Ertalab havo harorati -4°C edi. Tushga kelib harorat 11°C ga ko'tarildi. Tushda harorat necha gradus bo'lgan?",
        acceptedAnswers: ["7"],
        answerUnit: "°C",
        hints: [
          "-4 ga 11 ni qo'shing.",
          "-4 + 11 = 11 - 4 = 7°C.",
        ],
        solution: "-4 + 11 = 7°C.",
      },
    ],
  },
];
