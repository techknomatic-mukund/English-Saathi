import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { AppButton, ProgressBar, Screen } from '@/components';
import { useProgress } from '@/context/ProgressContext';
import { buildQuiz } from '@/features/quiz/generate';
import { ChoiceQuestion } from '@/features/quiz/ChoiceQuestion';
import { TranslateQuestion } from '@/features/quiz/TranslateQuestion';
import { font, spacing } from '@/theme';
import type { QuizType } from '@/types';

export default function QuizPlay() {
  const { type } = useLocalSearchParams<{ type: QuizType }>();
  const router = useRouter();
  const { recordQuiz } = useProgress();

  const questions = useMemo(() => buildQuiz(type), [type]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  const q = questions[index];
  const isLast = index === questions.length - 1;

  const onAnswered = (correct: boolean) => {
    setAnswered(true);
    if (correct) setScore((s) => s + 1);
  };

  const next = async () => {
    if (!isLast) {
      setIndex((i) => i + 1);
      setAnswered(false);
      return;
    }
    await recordQuiz(type, score, questions.length);
    router.replace({ pathname: '/quiz/result', params: { type, score: String(score), total: String(questions.length) } });
  };

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: 'Quiz' }} />
      <View style={{ gap: spacing.sm }}>
        <Text style={font.small}>
          Question {index + 1} of {questions.length}
        </Text>
        <ProgressBar value={(index + (answered ? 1 : 0)) / questions.length} />
      </View>

      {/* key resets question state when moving on */}
      <View key={index}>
        {q.kind === 'mcq' && (
          <ChoiceQuestion prompt={q.prompt} speakText={q.word} options={q.options} answer={q.answer} onAnswered={onAnswered} />
        )}
        {q.kind === 'fill' && (
          <ChoiceQuestion prompt={q.sentence} options={q.options} answer={q.answer} onAnswered={onAnswered} />
        )}
        {q.kind === 'translate' && (
          <TranslateQuestion promptMr={q.promptMr} bank={q.bank} answer={q.answer} onAnswered={onAnswered} />
        )}
      </View>

      {answered ? <AppButton title={isLast ? 'See result' : 'Next'} onPress={next} /> : null}
    </Screen>
  );
}
