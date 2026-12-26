import { ref } from 'vue'

export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

const message = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

const notify = (text: string) => {
  message.value = text
  clearTimeout(timer)
  timer = setTimeout(() => (message.value = ''), 1900)
}

export function useSpeech() {

  const speak = (text: string) => {
    if (!speechSupported) {
      notify('当前浏览器不支持朗读')
      return
    }
    try {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.88
      window.speechSynthesis.speak(utterance)
    } catch {
      notify('朗读暂不可用')
    }
  }

  return { speak, message, notify }
}
