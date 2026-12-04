// Reads a word aloud with the browser's built-in voice.
// This is an approximation: replace it with real recordings of speakers when you have them.
export function speak(text) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.rate = 0.8
  window.speechSynthesis.speak(u)
}
