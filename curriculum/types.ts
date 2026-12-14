export const GRADE_MIN = 5;
export const GRADE_MAX = 8;
export const MAX_RESULTS = 6;

export type SubjectId = "science" | "mathematics";

export type FormulaId =
  | "weight"
  | "force"
  | "work"
  | "kinetic_energy"
  | "gravitational_potential_energy"
  | "power"
  | "integer_power";

export type LessonSection = {
  heading: string;
  paragraphs: string[];
};

export type LessonFormula = {
  name: string;
  expression: string;
  meaning: string;
};

export type WorkedExample = {
  title: string;
  prompt: string;
  steps: string[];
  answer: string;
};

export type PracticeItem = {
  id: string;
  question: string;
  hint: string;
  answer: string;
  accepted: string[];
};

export type Lesson = {
  slug: string;
  subject: SubjectId;
  subjectLabel: "Science" | "Mathematics";
  discipline: "Physics" | "Algebra";
  topic: string;
  topicSlug: string;
  title: string;
  grades: number[];
  summary: string;
  keywords: string[];
  sections: LessonSection[];
  formulas: LessonFormula[];
  examples: WorkedExample[];
  practice: PracticeItem[];
  watchouts: string[];
};

export type LessonCard = {
  slug: string;
  title: string;
  grades: number[];
  subject: SubjectId;
  subjectLabel: Lesson["subjectLabel"];
  discipline: Lesson["discipline"];
  topic: string;
  topicSlug: string;
  summary: string;
  url: string;
};

export const FORMULAS: { id: FormulaId; expression: string; needs: string; grades: number[] }[] = [
  {
    id: "weight",
    expression: "W = m × 9.8",
    needs: "massKg",
    grades: [5, 6, 7, 8],
  },
  {
    id: "force",
    expression: "F = m × a",
    needs: "massKg and accelerationMps2",
    grades: [8],
  },
  {
    id: "work",
    expression: "W = F × d",
    needs: "forceN and distanceM, used when the force and the distance point the same way",
    grades: [6, 7, 8],
  },
  {
    id: "kinetic_energy",
    expression: "KE = ½ × m × v²",
    needs: "massKg and speedMps",
    grades: [6, 7, 8],
  },
  {
    id: "gravitational_potential_energy",
    expression: "GPE = m × 9.8 × h",
    needs: "massKg and heightM",
    grades: [6, 7, 8],
  },
  {
    id: "power",
    expression: "P = W ÷ t",
    needs: "workJ and timeS",
    grades: [8],
  },
  {
    id: "integer_power",
    expression: "aⁿ",
    needs: "base and exponent, both integers",
    grades: [6, 7, 8],
  },
];
