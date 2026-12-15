type RecognitionModule = typeof import('expo-speech-recognition').ExpoSpeechRecognitionModule;

let mod: RecognitionModule | null = null;
try {
  // Throws inside Expo Go (native module is only in a development build).
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  mod = require('expo-speech-recognition').ExpoSpeechRecognitionModule;
} catch {
  mod = null;
}

/** null when running in Expo Go, where speech recognition is not available. */
export const recognition = mod;
export const isRecognitionAvailable = mod !== null;
