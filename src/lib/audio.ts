export type SpeakOptions = {
  rate?: number
  pitch?: number
  voiceName?: string
  lang?: string
  slow?: boolean
  onEnd?: () => void
}

export const getAvailableVoices = () => {
  if (typeof window === 'undefined' || !window.speechSynthesis) return []
  return window.speechSynthesis.getVoices()
}

export const speakText = (text: string, options: SpeakOptions = {}) => {
  if (typeof window === 'undefined' || !window.speechSynthesis) return false
  const utterance = new SpeechSynthesisUtterance(text)
  const voices = getAvailableVoices()
  const selected = voices.find((voice) => voice.name === options.voiceName)
  if (selected) utterance.voice = selected
  utterance.rate = options.slow ? 0.8 : options.rate ?? 1
  utterance.pitch = options.pitch ?? 1
  utterance.lang = options.lang ?? 'en-US'
  if (options.onEnd) utterance.onend = options.onEnd
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
  return true
}

export const playLocalAudio = async (src: string) => {
  try {
    const audio = new Audio(src)
    await audio.play()
    return true
  } catch {
    return false
  }
}

export const getFallbackAudioSrc = (id: string) => `/audio/${id}.mp3`
