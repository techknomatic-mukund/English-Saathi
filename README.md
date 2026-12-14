# English Saathi (V1)

Offline English learning app for Marathi speakers. React Native + Expo (SDK 58) + TypeScript.

## Run
```
npm install
npx expo start          # press "a" for Android emulator / scan QR with Expo Go
npm run typecheck
```

## Structure
```
app/                      expo-router routes (file = screen)
  (tabs)/                 Home, Learn, Quiz, Profile (bottom navigation)
  learn/{vocabulary,grammar,sentences}/   list + [id] lesson screens
  quiz/[type].tsx, result.tsx             quiz player + result
src/
  data/                   content as JSON (vocabulary, grammar, sentences) + typed loader
  db/                     expo-sqlite: schema/migrations + progress repository
  context/                ProgressContext (completed lessons, quiz stats)
  features/quiz/          question generator (MCQ / fill / translate) + question views
  components/             reusable UI (Card, ListRow, AppButton, SpeakButton, ...)
  services/speech.ts      pronunciation via expo-speech (offline device TTS)
  theme/, types/
```

## Adding content
Edit the JSON files in `src/data/`. Quizzes are generated from that content automatically.
Progress is keyed `type:id` (e.g. `vocab:family`) in the `completed_lessons` SQLite table;
quiz scores go in `quiz_results`.
