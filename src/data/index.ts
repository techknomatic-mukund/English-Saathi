import vocabularyJson from './vocabulary.json';
import grammarJson from './grammar.json';
import sentencesJson from './sentences.json';
import type { GrammarTopic, SentenceSet, VocabLesson } from '@/types';

export const vocabLessons = vocabularyJson as VocabLesson[];
export const grammarTopics = grammarJson as GrammarTopic[];
export const sentenceSets = sentencesJson as SentenceSet[];

/** Every lesson in the app, used for overall progress calculation. */
export const TOTAL_LESSONS = vocabLessons.length + grammarTopics.length + sentenceSets.length;

export const lessonKey = (type: 'vocab' | 'grammar' | 'sentences', id: string) => `${type}:${id}`;
