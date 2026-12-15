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

## Speaking practice (development build required)
Learn → Speaking Practice: speak any sentence, the app checks the grammar (free public
LanguageTool API, no key/account, needs internet), reads the corrected sentence aloud and asks you to repeat it.

Speech recognition is a native module, so it does **not** work in Expo Go. Build a development APK once:
```
npm i -g eas-cli
eas login                                   # free Expo account
eas build -p android --profile development  # downloads an APK to install on the phone
npx expo start --dev-client                 # then open the installed app and connect
```
The rest of the app still runs in Expo Go; the Speaking screen shows a notice there.
