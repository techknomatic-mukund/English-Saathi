import * as Speech from 'expo-speech';

/** Speaks English text with the device's offline text-to-speech engine. */
export function speak(text: string, rate = 0.9) {
  Speech.stop();
  Speech.speak(text, { language: 'en-IN', rate });
}

export function stopSpeaking() {
  Speech.stop();
}
