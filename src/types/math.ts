export type GradeBand = "boshlangich" | "orta" | "yuqori";

export type VisualizerType =
  | "number-line"
  | "area-grid"
  | "motion-sim"
  | "fraction-bar"
  | "percent-scale"
  | "linear-graph"
  | "quadratic-graph"
  | "pythagoras-sim"
  | "progression-bars"
  | "unit-circle"
  | "derivative-tangent";

export interface FormulaItem {
  name: string;
  expression: string;
  note: string;
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface TopicConcept {
  overview: string;
  keyRules: string[];
  formulas: FormulaItem[];
  workedExample: WorkedExample;
  visualizer: VisualizerType;
  visualizerTitle: string;
  visualizerCaption: string;
}

export type ExerciseKind = "test" | "masala";

export interface ExerciseItem {
  id: string;
  kind: ExerciseKind;
  question: string;
  options?: string[];
  correctOptionIndex?: number;
  acceptedAnswers?: string[];
  answerUnit?: string;
  hints: string[];
  solution: string;
  isGenerated?: boolean;
}

export interface MathTopic {
  id: string;
  grade: number;
  title: string;
  category: string;
  estimatedMinutes: number;
  summary: string;
  concept: TopicConcept;
  exercises: ExerciseItem[];
}

export interface GradeMeta {
  grade: number;
  label: string;
  band: GradeBand;
  bandLabel: string;
  focus: string;
  helperTips: string[];
}

export interface StudentProgress {
  completedExerciseIds: string[];
  correctExerciseIds: string[];
  studiedTopicIds: string[];
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: number;
}
