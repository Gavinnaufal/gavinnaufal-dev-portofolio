import { ref } from 'vue'

const isSoundEnabled = ref(false)
let audioCtx = null

const getAudioContext = () => {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

/**
 * Play a short synthesized click sound when audio is enabled.
 */
export const playClickSound = () => {
  if (!isSoundEnabled.value) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(420, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.04)

    gain.gain.setValueAtTime(0.12, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start()
    osc.stop(ctx.currentTime + 0.045)
  } catch {
    // Graceful fallback if Web Audio is blocked
  }
}

/**
 * Play a subtle synthesized hover sound when audio is enabled.
 */
export const playHoverSound = () => {
  if (!isSoundEnabled.value) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(980, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.025)

    gain.gain.setValueAtTime(0.035, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.025)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start()
    osc.stop(ctx.currentTime + 0.03)
  } catch {
    // Ignore audio error
  }
}

/**
 * Toggle synthesized UI sound effects on or off.
 */
export const toggleSound = () => {
  isSoundEnabled.value = !isSoundEnabled.value
  if (isSoundEnabled.value) {
    getAudioContext()
    playClickSound()
  }
}

export { isSoundEnabled }

/**
 * Composable for synthesized Web Audio UI feedback.
 */
export function useAudio() {
  return {
    isSoundEnabled,
    toggleSound,
    playClickSound,
    playHoverSound,
  }
}
