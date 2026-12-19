export interface VocabWord {
  id: string;
  en: string;
  mr: string;
  example: string;
  exampleMr: string;
}
export interface VocabLesson {
  id: string;
  title: string;
  titleMr: string;
  icon: string;
  words: VocabWord[];
}

export interface Example {
  en: string;
  mr: string;
}
export interface FillExercise {
  sentence: string; // contains "___"
  options: string[];
  answer: string;
}
export interface GrammarTopic {
  id: string;
  title: string;
  titleMr: string;
  icon: string;
  explanationMr: string[];
  examples: Example[];
  exercises: FillExercise[];
}

export interface SentenceItem {
  id: string;
  mr: string;
  en: string;
}
export interface SentenceSet {
  id: string;
  title: string;
  titleMr: string;
  icon: string;
  items: SentenceItem[];
}

export type LessonType = 'vocab' | 'grammar' | 'sentences';
export type QuizType = 'mcq' | 'fill' | 'translate' | 'mixed' | `level-${number}`;

export type LevelItem =
  | { k: 'c'; prompt: string; answer: string; wrong: string[] }
  | { k: 't'; mr: string; en: string; extra: string[] };
export interface QuizLevel {
  id: number;
  band: string;
  title: string;
  titleMr: string;
  icon: string;
  items: LevelItem[];
}

export type Question =
  | { kind: 'mcq'; prompt: string; word: string; options: string[]; answer: string }
  | { kind: 'fill'; sentence: string; options: string[]; answer: string }
  | { kind: 'translate'; promptMr: string; bank: string[]; answer: string[] };

export interface QuizResult {
  id: number;
  type: QuizType;
  score: number;
  total: number;
  takenAt: number;
}
