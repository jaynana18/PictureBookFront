import type { DeviceService, SpeechOptions } from './device-service'

const preferredEnglishVoices = ['Ava', 'Samantha', 'Allison', 'Susan', 'Zoe', 'Karen', 'Daniel']
const noveltyVoiceNames = [
  'Albert',
  'Bad News',
  'Bahh',
  'Bells',
  'Boing',
  'Bubbles',
  'Cellos',
  'Good News',
  'Jester',
  'Organ',
  'Superstar',
  'Trinoids',
  'Whisper',
  'Wobble',
  'Zarvox',
]

async function getAvailableVoices(): Promise<SpeechSynthesisVoice[]> {
  const voices = window.speechSynthesis.getVoices()
  if (voices.length > 0) return voices

  return new Promise((resolve) => {
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      resolve(window.speechSynthesis.getVoices())
    }

    window.speechSynthesis.addEventListener('voiceschanged', finish, { once: true })
    window.setTimeout(finish, 500)
  })
}

function selectVoice(voices: SpeechSynthesisVoice[], language: string) {
  const languagePrefix = language.split('-')[0].toLowerCase()
  const matchingVoices = voices.filter(
    (voice) =>
      voice.lang.toLowerCase().startsWith(languagePrefix) &&
      !noveltyVoiceNames.some((name) => voice.name.toLowerCase().includes(name.toLowerCase())),
  )

  for (const preferredName of preferredEnglishVoices) {
    const preferredVoice = matchingVoices.find((voice) =>
      voice.name.toLowerCase().includes(preferredName.toLowerCase()),
    )
    if (preferredVoice) return preferredVoice
  }

  return (
    matchingVoices.find((voice) => voice.lang.toLowerCase() === language.toLowerCase() && voice.localService) ??
    matchingVoices.find((voice) => voice.default) ??
    matchingVoices.find((voice) => voice.localService)
  )
}

export const webDeviceService: DeviceService = {
  async pickImages() {
    throw new Error('Web 图片选择将在照片绘本阶段实现。')
  },

  async speak(text: string, options: SpeechOptions = {}) {
    window.speechSynthesis.cancel()
    const voices = await getAvailableVoices()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = options.language ?? 'en-US'
    utterance.rate = options.rate ?? 1
    utterance.pitch = 1
    utterance.volume = 1
    utterance.voice = selectVoice(voices, utterance.lang) ?? null
    window.speechSynthesis.speak(utterance)
  },

  async saveFile() {
    throw new Error('Web 文件导出将在导出阶段实现。')
  },
}
