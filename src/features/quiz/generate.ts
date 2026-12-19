import { grammarTopics, sentenceSets, vocabLessons } from '@/data';
import { getLevel, parseLevelType, quizLevels } from '@/data/levels';
import type { Question, QuizType } from '@/types';

export const QUESTIONS_PER_QUIZ = 10;

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const allWords = () => vocabLessons.flatMap((l) => l.words);
const allSentences = () => sentenceSets.flatMap((s) => s.items);
const allFills = () => grammarTopics.flatMap((t) => t.exercises);

function mcqQuestions(): Question[] {
  const words = allWords();
  return words.map((w) => {
    const distractors = shuffle(words.filter((x) => x.mr !== w.mr)).slice(0, 3).map((x) => x.mr);
    return {
      kind: 'mcq' as const,
      prompt: `What is the Marathi meaning of "${w.en}"?`,
      word: w.en,
      options: shuffle([w.mr, ...distractors]),
      answer: w.mr,
    };
  });
}

function fillQuestions(): Question[] {
  return allFills().map((e) => ({
    kind: 'fill' as const,
    sentence: e.sentence,
    options: shuffle(e.options),
    answer: e.answer,
  }));
}

function translateQuestions(): Question[] {
  const sentences = allSentences();
  return sentences.map((s) => {
    const answer = s.en.split(' ');
    const extras = shuffle(
      sentences
        .filter((x) => x.id !== s.id)
        .flatMap((x) => x.en.split(' '))
        .filter((w) => !answer.includes(w))
    );
    const distractors = Array.from(new Set(extras)).slice(0, 3);
    return { kind: 'translate' as const, promptMr: s.mr, answer, bank: shuffle([...answer, ...distractors]) };
  });
}

/** Levels past the hand-written ones: fresh mix from the whole word bank, harder as n grows. */
function endlessLevel(n: number): Question[] {
  const mcq = Math.max(2, 5 - Math.floor(n / 4));
  const fill = Math.min(4, 2 + Math.floor(n / 6));
  const trans = QUESTIONS_PER_QUIZ - mcq - fill;
  return [
    ...shuffle(mcqQuestions()).slice(0, mcq),
    ...shuffle(fillQuestions()).slice(0, fill),
    ...shuffle(translateQuestions()).slice(0, trans),
  ];
}

function levelQuestions(id: number): Question[] {
  const level = getLevel(id);
  if (!level) return endlessLevel(id - quizLevels.length);
  // keep question order (easy -> hard); only shuffle the answer options
  return level.items.map((it): Question =>
    it.k === 'c'
      ? { kind: 'fill', sentence: it.prompt, options: shuffle([it.answer, ...it.wrong]), answer: it.answer }
      : {
          kind: 'translate',
          promptMr: it.mr,
          answer: it.en.split(' '),
          bank: shuffle([...it.en.split(' '), ...it.extra]),
        }
  );
}

export function buildQuiz(type: QuizType): Question[] {
  const levelId = parseLevelType(type);
  if (levelId !== null) return levelQuestions(levelId);
  let pool: Question[];
  if (type === 'mcq') pool = mcqQuestions();
  else if (type === 'fill') pool = fillQuestions();
  else if (type === 'translate') pool = translateQuestions();
  else {
    pool = [
      ...shuffle(mcqQuestions()).slice(0, 4),
      ...shuffle(fillQuestions()).slice(0, 3),
      ...shuffle(translateQuestions()).slice(0, 3),
    ];
  }
  return shuffle(pool).slice(0, QUESTIONS_PER_QUIZ);
}

export const isTranslationCorrect = (given: string[], answer: string[]) =>
  given.length === answer.length && given.every((w, i) => w === answer[i]);
