import { useCallback, useEffect, useRef, useState } from 'react';
import { recognition } from '@/services/speechRecognition';
import { checkGrammar, GrammarResult, repeatMatches } from '@/services/grammarCheck';
import { speak, stopSpeaking } from '@/services/speech';

export type Phase = 'idle' | 'listening' | 'checking';
export type Mode = 'free' | 'repeat';

export interface HistoryItem {
  id: number;
  text: string;
  ok: boolean;
}

const ERRORS: Record<string, string> = {
  'no-speech': "I didn't hear anything. Tap the mic and try again.",
  'not-allowed': 'Microphone permission is needed. Please allow it in Settings.',
  network: 'Speech recognition needs an internet connection on this phone.',
  'language-not-supported': 'English speech recognition is not available on this phone.',
};

/** Free-speaking practice: speak -> grammar check -> hear correction -> repeat. */
export function useSpeaking() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [mode, setMode] = useState<Mode>('free');
  const [live, setLive] = useState(''); // interim transcript
  const [result, setResult] = useState<GrammarResult | null>(null);
  const [target, setTarget] = useState<string | null>(null); // corrected sentence to repeat
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const finalText = useRef('');
  const modeRef = useRef<Mode>('free');
  const targetRef = useRef<string | null>(null);
  const nextId = useRef(1);
  modeRef.current = mode;
  targetRef.current = target;

  const addHistory = (text: string, ok: boolean) =>
    setHistory((h) => [{ id: nextId.current++, text, ok }, ...h].slice(0, 10));

  const handleSpoken = useCallback(async (spoken: string) => {
    if (modeRef.current === 'repeat' && targetRef.current) {
      const ok = repeatMatches(spoken, targetRef.current);
      setPhase('idle');
      if (ok) {
        setFeedback({ ok: true, text: 'Perfect! You said it correctly. 🎉' });
        setMode('free');
        setTarget(null);
      } else {
        setFeedback({ ok: false, text: `You said: "${spoken}". Listen again and repeat.` });
      }
      return;
    }

    setPhase('checking');
    try {
      const r = await checkGrammar(spoken);
      setResult(r);
      setPhase('idle');
      if (r.issues.length === 0) {
        addHistory(r.checked, true);
        setFeedback({ ok: true, text: 'Great sentence! No mistakes found. 👏' });
      } else {
        addHistory(r.checked, false);
        if (r.corrected !== r.checked) {
          setTarget(r.corrected);
          setMode('repeat');
          setFeedback({ ok: false, text: 'Listen to the correct sentence, then repeat it.' });
          speak(r.corrected);
        } else {
          setFeedback({ ok: false, text: 'Something is not right. Try saying the sentence differently.' });
        }
      }
    } catch {
      setPhase('idle');
      setError('Could not check grammar. Please check your internet connection and try again.');
    }
  }, []);

  useEffect(() => {
    if (!recognition) return;
    const subs = [
      recognition.addListener('result', (e) => {
        const t = e.results[0]?.transcript ?? '';
        setLive(t);
        if (e.isFinal) finalText.current = t;
      }),
      recognition.addListener('error', (e) => {
        finalText.current = '';
        setPhase('idle');
        if (e.error !== 'aborted') setError(ERRORS[e.error] ?? `Speech error: ${e.message}`);
      }),
      recognition.addListener('end', () => {
        const spoken = finalText.current.trim();
        finalText.current = '';
        setLive('');
        setPhase((p) => (p === 'listening' ? (spoken ? 'checking' : 'idle') : p));
        if (spoken) handleSpoken(spoken);
      }),
    ];
    return () => {
      subs.forEach((s) => s.remove());
      recognition?.abort();
      stopSpeaking();
    };
  }, [handleSpoken]);

  const startListening = useCallback(async () => {
    if (!recognition) return;
    stopSpeaking();
    setError(null);
    setFeedback(null);
    const perm = await recognition.requestPermissionsAsync();
    if (!perm.granted) {
      setError(ERRORS['not-allowed']);
      return;
    }
    if (modeRef.current === 'free') setResult(null);
    finalText.current = '';
    setLive('');
    setPhase('listening');
    recognition.start({ lang: 'en-IN', interimResults: true, continuous: false });
  }, []);

  const stopListening = useCallback(() => recognition?.stop(), []);
  const replayTarget = useCallback(() => targetRef.current && speak(targetRef.current), []);
  const skipRepeat = useCallback(() => {
    setMode('free');
    setTarget(null);
    setFeedback(null);
  }, []);

  return { phase, mode, live, result, target, feedback, error, history, startListening, stopListening, replayTarget, skipRepeat };
}
