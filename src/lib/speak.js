// Uses the most natural English voice available in the visitor's browser.
// This is still a reading aid, not a substitute for a speaker's recording.
export function speak(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const synth = window.speechSynthesis
  synth.cancel()

  const u = new SpeechSynthesisUtterance(text)
  const voices = synth.getVoices()
  const englishVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith('en'))
  u.voice = englishVoices.find((voice) => /natural|neural|samantha|google/i.test(voice.name))
    || englishVoices.find((voice) => voice.default)
    || englishVoices[0]
    || null
  u.rate = 0.88
  u.pitch = 1.02
  u.volume = 0.9
  synth.speak(u)
}
